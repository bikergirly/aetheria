let users={"Luna":"dev123"};
let messages=[];
let music="";
let typing=false;

export default {
  async fetch(req){
    let url=new URL(req.url);

    if(url.pathname=="/login"){
      let {u,p}=await req.json();
      if(!users[u]) users[u]=p;
      return new Response(JSON.stringify({ok:users[u]===p}));
    }

    if(url.pathname=="/send"){
      let d=await req.json();
      messages.push(d);
      typing=false;
      return new Response("ok");
    }

    if(url.pathname=="/music"){
      music=(await req.json()).url;
      return new Response("ok");
    }

    if(url.pathname=="/state"){
      return new Response(JSON.stringify({
        messages,
        music,
        typing
      }));
    }

    return new Response("ok");
  }
};
