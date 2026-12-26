function equal(){
    let val = calc.txt.value;
    // val = val.replaceAll("²", "**2");
    // val = val.replaceAll("¹ᐟ²", "**(1/2)");
    let tab = val.split("");
    let copen = 0;
    let cclose = 0;

    for(let i = 0; i < tab.length; i++){
        if(tab[i] === "("){
            copen++;
        }else if(tab[i] === ")"){
            cclose++;
        }else if(tab[i]==="¹"&&tab[i+1]==="ᐟ"&&tab[i+2]==="²"){
            tab[i]="**(1/2)";
            tab[i+1]="";
            tab[i+2]="";
        }else if(tab[i]==="²"){
            tab[i]="**2";
        }
    }

    if((cclose > copen)){
        history(val);
        calc.txt.value = "error";
        return;
    }else if(copen > cclose){
        for(let i = 0; i < (copen - cclose); i++){
            tab[tab.length] = ")";
        }
    }

    val = tab.join("");
    try{
        history(val);
        let v=eval(val);
        if(!isFinite(v)){
            calc.txt.value = "error";
            return;
        }
        v = v.toString();
        tab=v.split("");
        if(v.length>16){
            for(let i=16;i<v.length;i++){
                tab.pop()
            }
        }
        v=tab.join("");
        calc.txt.value = v;
    }catch{
        calc.txt.value = "error";
    }
}

function backspace(){
    let val=calc.txt.value;
    let tab = val.split("");
    tab.pop();
    calc.txt.value=tab.join("");

}

let Memory = 0;

function Mp(){
    let num = parseFloat(calc.txt.value);
    if(!isNaN(num)){
        Memory += num;
    }
}

function Mm(){
    let num = parseFloat(calc.txt.value);
    if(!isNaN(num)){
        Memory -= num;
    }
}

function Mr(){
    addsymbol(Memory.toString());
}

function Mc(){
    Memory = 0;
}

const hist=[];

function history(val){
    const p = document.createElement('p');
    p.innerText = val;
    hist.unshift(p);
    if(hist.length > 16){
        const removed = hist.pop();
        removed.remove();
    }
    const container = document.getElementById("hist");
    container.prepend(p);
    return;
}
function clearhist(){
    while(hist.length>0){
        const removed=hist.pop();
        removed.remove();
    }
}
function addsymbol(symbol){
    if(calc.txt.value.length>=16){
        return;
    }else 
        if(calc.txt.value==="error"){
            calc.txt.value="";
        }
        if(calc.txt.value.length<=0){
        if((symbol==='+') || (symbol==='*') || (symbol==='/') || (symbol==='.')){
            return;
        }else{
            calc.txt.value+=symbol;
        }
    }
    else{
        let tab=calc.txt.value.split("");
        if(((tab[tab.length-1]==='+') || (tab[tab.length-1]==='-') || (tab[tab.length-1]==='*') || (tab[tab.length-1]==='/') || (tab[tab.length-1]==='.') ) && ((symbol==='+') || (symbol==='-') || (symbol==='*') || (symbol==='/') || (symbol==='.'))){
            tab.pop();
            tab[tab.length]=symbol;
        }else{
            if(symbol === "("){
                if(tab[tab.length-1] >= "0" && tab[tab.length-1] <= "9"){
                    tab[tab.length] = "*";
                }
                tab[tab.length]="(";
            }else{
                tab[tab.length]=symbol;
            }
        }
        calc.txt.value=tab.join("");
    }
}
function power(){
    let val = calc.txt.value;
    if(val.length <= 0){
        return;
    }
    let last = val[val.length-1];
    if(last === "+" || last === "-" || last === "*" || last === "/" || last === "."){
        return;
    }
    addsymbol("²");
}
function sqrt(){
    let val = calc.txt.value;

    if(val.length <= 0){
        return;
    }

    let last = val[val.length-1];

    if(last === "+" || last === "-" || last === "*" || last === "/" || last === "."){
        return;
    }

    addsymbol("¹ᐟ²");
}
function Random(){
    let rand=Math.floor(Math.random()*10);
    addsymbol(rand.toString());
}