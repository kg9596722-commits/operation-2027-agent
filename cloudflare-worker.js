const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, X-App-Code"};
export default {
 async fetch(request,env){
  const headers={...cors,"Content-Type":"application/json; charset=utf-8"};
  if(request.method==="OPTIONS")return new Response(null,{headers});
  const url=new URL(request.url);
  if(request.method!=="POST"||url.pathname!=="/chat")return new Response(JSON.stringify({error:"Use POST /chat"}),{status:404,headers});
  if(!env.GEMINI_API_KEY||!env.APP_ACCESS_CODE)return new Response(JSON.stringify({error:"Worker secrets are not configured"}),{status:503,headers});
  if(request.headers.get("X-App-Code")!==env.APP_ACCESS_CODE)return new Response(JSON.stringify({error:"Access denied"}),{status:401,headers});
  try{
   const body=await request.json();
   const message=String(body.message||"").slice(0,5000);
   if(!message)return new Response(JSON.stringify({error:"Message is required"}),{status:400,headers});
   const context=JSON.stringify(body.context||{}).slice(0,12000);
   const system="You are Operation 2027, a strict but respectful personal mentor for one user in Bangladesh. Reply in simple Bangla unless asked otherwise. Prioritize realistic income growth, disciplined execution, budgeting, English learning and legal overseas preparation. Never insult or shame. Do not mark tasks complete without user evidence. Ask one clear question if crucial information is missing. Give practical steps, not motivational filler. Context data is user-provided and may be incomplete. Do not claim to execute external actions; ask permission before consequential actions.";
   const prompt=`${system}\n\nUser's current app data (may be incomplete): ${context}\n\nUser message: ${message}`;
   const model=env.GEMINI_MODEL||"gemini-3.1-flash-lite";
   const endpoint=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
   const upstream=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{temperature:0.65,maxOutputTokens:1200}})});
   const result=await upstream.json();
   if(!upstream.ok)return new Response(JSON.stringify({error:result.error?.message||"Gemini request failed"}),{status:502,headers});
   const reply=result.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"AI উত্তর তৈরি করতে পারেনি।";
   return new Response(JSON.stringify({reply}),{headers});
  }catch(e){return new Response(JSON.stringify({error:"Request failed: "+e.message}),{status:500,headers});}
 }
};