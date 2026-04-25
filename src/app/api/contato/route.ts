import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

type ContatoBody = {
    nome: string;
    email: string;
    telefone?: string;
    servico?: string;
    mensagem: string;
};

// validação básica de e-mail
const emailValido = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// escapa HTML pra prevenir injection no template do e-mail
const escape = (str: string = '') =>
    str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

export async function POST(req: Request) {
    try {
        const body: ContatoBody = await req.json();
        const { nome, email, telefone, servico, mensagem } = body;

        // validação
        if (!nome?.trim() || !email?.trim() || !mensagem?.trim()) {
            return NextResponse.json(
                { error: 'Campos obrigatórios faltando.' },
                { status: 400 }
            );
        }

        if (!emailValido(email)) {
            return NextResponse.json(
                { error: 'E-mail inválido.' },
                { status: 400 }
            );
        }

        if (mensagem.length > 5000) {
            return NextResponse.json(
                { error: 'Mensagem muito longa.' },
                { status: 400 }
            );
        }

        // template do e-mail
        const html = `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1a1a1a;">
                <h2 style="margin: 0 0 16px;">Novo lead pelo site</h2>
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px 0; font-weight: 600; width: 120px;">Nome:</td><td>${escape(nome)}</td></tr>
                    <tr><td style="padding: 8px 0; font-weight: 600;">E-mail:</td><td><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
                    <tr><td style="padding: 8px 0; font-weight: 600;">Telefone:</td><td>${escape(telefone || '—')}</td></tr>
                    <tr><td style="padding: 8px 0; font-weight: 600;">Serviço:</td><td>${escape(servico || '—')}</td></tr>
                </table>
                <h3 style="margin: 24px 0 8px;">Mensagem</h3>
                <div style="padding: 16px; background: #f5f5f5; border-radius: 8px; white-space: pre-wrap;">${escape(mensagem)}</div>
                <p style="margin-top: 24px; font-size: 12px; color: #888;">Enviado pelo formulário de contato — elunix.com.br</p>
            </div>
        `;

        // envia o e-mail
        const { error } = await resend.emails.send({
            from: process.env.EMAIL_FROM!,
            to: process.env.EMAIL_TO!,
            replyTo: email, // você responde direto pro lead
            subject: `Novo lead: ${nome}${servico ? ` (${servico})` : ''}`,
            html,
        });

        if (error) {
            console.error('Resend error:', error);
            return NextResponse.json(
                { error: 'Falha ao enviar e-mail.' },
                { status: 500 }
            );
        }

        // ping opcional no Telegram (não bloqueia se falhar)
        if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
            const texto = `🔔 *Novo lead Elunix*\n\n*Nome:* ${nome}\n*Email:* ${email}\n*Telefone:* ${telefone || '—'}\n*Serviço:* ${servico || '—'}\n\n${mensagem}`;
            
            fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: process.env.TELEGRAM_CHAT_ID,
                    text: texto,
                    parse_mode: 'Markdown',
                }),
            }).catch(err => console.error('Telegram error:', err));
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error('Contato API error:', err);
        return NextResponse.json(
            { error: 'Erro interno.' },
            { status: 500 }
        );
    }
}