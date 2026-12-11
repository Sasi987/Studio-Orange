export const welcomeActions = [
  { id: 'chat', title: 'Chat with us', description: 'Ask a photography question', icon: 'chat' },
  { id: 'quote', title: 'Get a Quote', description: 'Share your event details', icon: 'quote' },
  { id: 'book', title: 'Book your photoshoot', description: 'Start a booking enquiry', icon: 'camera' },
  { id: 'services', title: 'Explore photography services', description: 'Browse the existing categories', icon: 'gallery' },
  { id: 'contact', title: 'Contact Studio Orange', description: 'Send an enquiry on WhatsApp', icon: 'contact' }
];

export const quickReplies = [
  { id: 'wedding', label: 'Wedding Photography', kind: 'message', message: 'Tell me about wedding photography' },
  { id: 'baby', label: 'Baby Photography', kind: 'message', message: 'Tell me about baby photography' },
  { id: 'packages', label: 'Photography Packages', kind: 'message', message: 'What photography packages do you offer?' },
  { id: 'quote', label: 'Get a Quote', kind: 'quote' },
  { id: 'book', label: 'Book Now', kind: 'book' },
  { id: 'location', label: 'Studio Location', kind: 'message', message: 'Where is the Studio Orange location?' },
  { id: 'team', label: 'Talk to Our Team', kind: 'whatsapp' }
];

const tamilScript = /[\u0B80-\u0BFF]/;

export function getAutomatedReply(message, { address, phone }) {
  const text = message.toLowerCase();
  const tamil = tamilScript.test(message);
  const tamilNote = tamil ? '\n\nஉங்கள் விசாரணையை WhatsApp மூலம் அனுப்பலாம்.' : '';
  let response;

  if (/price|pricing|package|cost|rate|fees?|quotation|quote|amount|விலை|கட்டணம்|பேக்கேஜ்|பணம்/.test(text)) {
    response = {
      text: 'Package prices are not listed in this chat, so I can’t confirm a rate. Use the quote form to share your event details and continue in WhatsApp.',
      action: { type: 'quote', label: 'Get a Quote' }
    };
  } else if (/availability|available|book(ing)?|reserve|date|schedule|நாள்|தேதி|புக்/.test(text)) {
    response = {
      text: 'This automated assistant cannot check the booking calendar or confirm availability. Please share your event details in the quote form.',
      action: { type: 'quote', label: 'Check by enquiry' }
    };
  } else if (/location|address|where|directions|எங்கே|முகவரி|இடம்/.test(text)) {
    response = {
      text: `The confirmed Studio Orange location is: ${address}`,
      action: { type: 'navigate', to: '/locations', label: 'View location details' }
    };
  } else if (/phone|telephone|call|contact|number|தொலைபேசி|எண்|போன்/.test(text)) {
    response = {
      text: `You can contact Studio Orange at ${phone}.`,
      action: { type: 'call', label: 'Call Studio Orange' }
    };
  } else if (/baby|newborn|maternity|baby shower|toddler|kulandhai|kuzhanthai|mazhalai|குழந்தை|பிறந்தநாள்/.test(text)) {
    response = {
      text: 'The website has a Baby Photography section with the available categories. Open it to explore the existing options.',
      action: { type: 'navigate', to: '/baby-photography', label: 'Explore Baby Photography' }
    };
  } else if (/outdoor|வெளிப்புறம்/.test(text)) {
    response = {
      text: 'Outdoor photography is listed in the existing photography categories. Open the category to explore it.',
      action: { type: 'navigate', to: '/gallery/outdoor', label: 'Explore Outdoor photography' }
    };
  } else if (/engagement|நிச்சயதார்த்தம்/.test(text)) {
    response = {
      text: 'Engagement photography is listed among the existing wedding categories.',
      action: { type: 'navigate', to: '/weddings/engagement', label: 'Explore Engagement photography' }
    };
  } else if (/candid|கேண்டிட்/.test(text)) {
    response = {
      text: 'Explore the existing Candid Moments gallery category.',
      action: { type: 'navigate', to: '/gallery/candid-moments', label: 'Explore Candid Moments' }
    };
  } else if (/video|videography|cinematic|film|திரைப்படம்/.test(text)) {
    response = {
      text: 'Video and wedding film categories are available in the existing gallery.',
      action: { type: 'navigate', to: '/gallery/videos', label: 'Explore Videos' }
    };
  } else if (/destination|overseas|international|வெளிநாடு/.test(text)) {
    response = {
      text: 'Destination categories are available on the website. This assistant cannot confirm projects, branches, or availability.',
      action: { type: 'navigate', to: '/destination-weddings', label: 'Explore destination categories' }
    };
  } else if (/wedding|marriage|kalyanam|thirumanam|திருமண|கல்யாண/.test(text)) {
    response = {
      text: 'Wedding photography categories are listed on the website. For event-specific details, send an enquiry through the quote form.',
      action: { type: 'navigate', to: '/weddings', label: 'Explore Wedding Photography' }
    };
  } else {
    response = {
      text: 'I could not find a confirmed answer for that question. You can continue your enquiry with Studio Orange on WhatsApp.',
      action: { type: 'whatsapp', label: 'Continue on WhatsApp' }
    };
  }

  return {
    ...response,
    text: `${response.text}${tamilNote}`,
    automated: true
  };
}
