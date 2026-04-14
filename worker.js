let users = { "Luna":"dev123" };
let messages = [];
let music = "";
let timer = null;
let friends = {};

export default {
  async fetch(req) {
    let url = new URL(req.url);

    if (url.pathname === "/login") {
      let {u,p} = await req.json();
      if (!users[u]) users[u]=p;
      return new Response(JSON.stringify({ok: users[u]===p}));
    }

    if (url.pathname === "/send") {
      messages.push(await req.json());
      return new Response("ok");
    }

    if (url.pathname === "/music") {
      music = (await req.json()).url;
      return new Response("ok");
    }

    if (url.pathname === "/timer") {
      timer = await req.json();
      return new Response("ok");
    }

    if (url.pathname === "/addFriend") {
      let {user,target} = await req.json();
      if (!friends[user]) friends[user]=[];
      friends[user].push(target);
      return new Response("ok");
    }

    if (url.pathname === "/state") {
      return new Response(JSON.stringify({messages,music,timer,friends}));
    }

    return new Response("ok");
  }
};
