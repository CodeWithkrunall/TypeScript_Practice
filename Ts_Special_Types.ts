export{}

/*let val : unknown = "strings";

if(typeof val === "string"){
  console.log(val.toUpperCase());
}
*/

/*{Real Examples — Jahan unknown Actually Aata Hai
1. API Response}*/

 /*
async function getUser() : Promise<unknown> {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    return res.json();
}

async function main(){
const user = await getUser();

if(typeof user === "object" &&  user !== null && "name" in user){

    console.log((user as {name : string }).name);
}
}
main()
*/
async function getUser(): Promise<unknown> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
  return res.json();
}

async function main() {
  const user = await getUser();

  if (typeof user === "object" && user !== null && "name" in user) {
    const u = user as { name: string }; // 🔥 ek baar cast
    console.log(u.name);
  }
}

main();