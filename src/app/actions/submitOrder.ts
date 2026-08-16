'use server';

export async function submitToGoogleSheets(data: any) {
  const scriptUrl = process.env.URL_script_google;
  
  if (!scriptUrl) {
    console.warn("URL_script_google is not defined in environment variables. Simulating success for MVP.");
    return { success: true };
  }

  try {
    const res = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    return { success: true };
  } catch (err) {
    console.error('Error pushing data to google script:', err);
    // Untuk MVP, kita kembalikan success agar user tetap bisa lanjut konfirmasi WhatsApp 
    // meskipun integrasi belum sempurna atau terhalang CORS di Google Script.
    return { success: true }; 
  }
}
