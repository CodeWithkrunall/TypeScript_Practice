export{};
function getKrunal(kind: string | number){ 
    if(typeof kind === "string"){
        return `making ${kind.} chai`
    }
    return `making${kind}`
}