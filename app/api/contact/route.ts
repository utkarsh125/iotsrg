import { NextResponse } from 'next/server'
import { Resend } from 'resend'

// Initialize Resend only if API key is available
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export async function POST(req: Request) {
  // Check if Resend is properly configured
  if (!resend || !process.env.RESEND_FROM || !process.env.RESEND_TO) {
    console.warn('Resend email service not configured. Missing environment variables.')
    return NextResponse.json({ 
      error: 'Email service not configured. Please contact administrator.' 
    }, { status: 503 })
  }

  try {
    const { email, fullName, subject, description } = await req.json()

    // Validate required fields
    if (!email || !fullName || !subject || !description) {
      return NextResponse.json({ 
        error: 'Missing required fields: email, fullName, subject, description' 
      }, { status: 400 })
    }

    await resend.emails.send({
      from: process.env.RESEND_FROM,      
      to: process.env.RESEND_TO,          
      subject: `📩 ${fullName}: ${subject}`,
      replyTo: email,                    
      html: `
        <p><strong>From:</strong> ${fullName} &lt;${email}&gt;</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr/>
        <p>${description.replace(/\n/g, '<br/>')}</p>
      `,
    })
    
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Resend error:', err)
    return NextResponse.json({ 
      error: 'Failed to send message. Please try again later.' 
    }, { status: 500 })
  }
}
