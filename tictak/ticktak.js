let gm = document.getElementById("gm")
console.log(gm)
let w = document.getElementById("w")
console.log(w)
let btn = document.getElementsByClassName("hh");
console.log(btn);
let starto = document.getElementById("starto")
console.log(starto)
let startx = document.getElementById("startx")
console.log(startx)
let prev = "0";
startx.addEventListener("click" , funstartx)
function funstartx(){
    prev="0"
}
starto.addEventListener("click",funstarto)
function funstarto(){
    prev="X"
}
for(let i =0;i<btn.length;i++){
    btn[i].addEventListener("click",changhandler)
    function changhandler(){
    starto.removeEventListener("click",funstarto)
    startx.removeEventListener("click",funstartx)
        if(btn[i].innerHTML!=""){
            return
        }
         if(prev=="0"){
            w.innerHTML="it's o turn"
            btn[i].innerHTML="X";
            prev="X";
        }
        else{
            w.innerHTML="it's x turn"
            btn[i].innerHTML="O";
            prev="0";
        }
        btn[i].removeEventListener("click",changhandler)

        win()
    }
    }
let wincond = [[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6],[1,4,7],[2,5,8],[0,3,6]]

function win(){
    for(let i=0;i<wincond.length;i++){
        let text = []
        for(let j=0;j<3;j++){
            let ind = wincond[i][j]
            text[j]=btn[ind].innerHTML
            console.log(text)
        }
        if(text[0]==text[1] && text[1]==text[2] &&  text[0]!=text[""]){
            gm.innerHTML=`${text[0]} is winner`
        }
    }
}
