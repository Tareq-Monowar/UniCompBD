
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

const escapeHtml = (value) => {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;')
}

export const sendEventApprovedEmail = async (email, event) => {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.warn('Email configuration is missing')
        return false
    }

    try {
        const title = escapeHtml(event.title)
        const university = escapeHtml(event.university || 'N/A')
        const category = escapeHtml(event.category || 'N/A')
        const eventDate = escapeHtml(event.event_date || 'N/A')

        const eventUrl = `${process.env.CLIENT_URL}/events/${encodeURIComponent(event.id)}`

        await transporter.sendMail({
            from: `"UniCompBD" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: `New Event Approved: ${event.title}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
                    <h2 style="color: #2563eb;">UniCompBD</h2>

                    <p>Hello,</p>

                    <p>
                        A new university event has been approved
                        and is now available on UniCompBD.
                    </p>

                    <div style="padding: 16px; background: #f3f4f6; border-radius: 8px;">
                        <h3>${title}</h3>
                        <p><strong>University:</strong> ${university}</p>
                        <p><strong>Category:</strong> ${category}</p>
                        <p><strong>Event Date:</strong> ${eventDate}</p>
                    </div>

                    <p>Visit UniCompBD to see the event details.</p>

                    <a
                        href="${eventUrl}"
                        style="display: inline-block; padding: 10px 18px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px;"
                    >
                        View Event
                    </a>

                    <p style="margin-top: 24px; color: #6b7280; font-size: 12px;">
                        This is an automated email from UniCompBD.
                    </p>
                </div>
            `
        })

        return true

    } catch (error) {
        console.error(`Email sending failed for ${email}:`, error.message)
        return false
    }
}
