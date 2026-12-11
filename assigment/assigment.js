//1
// let btn = document.getElementById("btn")
// console.log(btn)
// let pa = document.getElementById("pa")
// console.log(pa)
// btn.addEventListener("click" , function(){
//     btn.innerHTML="BUTTUN CLICKED!"
//     pa.innerHTML="Good Morning CodingGita students, Welcome to out classes!!"
// })


//2
// let b = document.getElementById("b")
// console.log("b")
// let s = document.getElementById("s")
// console.log("S")
// b.addEventListener("click" , function(){
//     s.style.backgroundColor="lightblue";
//     s.style.fontSize="50px";
//     s.style.color="red";
// })


//3
// let nn = document.getElementById("nn")
// console.log(nn)
// let did = document.getElementById("did")
// console.log(did)
// nn.addEventListener("click" , function(){
//     did.innerHTML = "hello evfoeryone!!!!"
//     did.style.backgroundColor = "lightpink"
// })


// // 4
// let input = document.getElementById("inp")
// console.log(inp)
// let count = document.getElementById("count")
// console.log(count)
// inp.addEventListener("input", function(){
//     let length = input.value.length;
//     count.innerHTML=`character:${length}`;
//     if(len<40){
//         count.style.color = "red"
//     }else{
//         count.style.color = "black"
//     }
// })


// 5
// let text = document.getElementById("text")
// console.log(text)
// let btn = document.getElementById("btn")
// console.log(btn)
// let h = document.getElementById("h")
// text.addEventListener("submit" , function(){
//     K.preventDetails()
//     h.innerHTML = "THANK YOU!!!"
// })


// 6
// let inp = document.getElementById("dd")
// console.log(inp)
// inp.addEventListener("keydown",function(e){
//     if(e.key ==" "){
//         document.body.style.backgroundColor = "grey"
//     }
// })
//6
// let box = document.getElementById("box")
// window.addEventListener("keydown",keyfunc)
// function keyfunc(e){
//     if(e.key==" "){
//         let a = Math.floor(Math.random()*256)
//         let b = Math.floor(Math.random()*256)
//         let c = Math.floor(Math.random()*256)
//         if(e.key == " "){
//             box.style.backgroundColor = `rgb(${a},${b},${c})`
//         }
//     }
// }

// 7
// let h1 = document.getElementById("heading");
// let btn1 = document.getElementById("btn1");
// let btn2 = document.getElementById("btn2");
// let btn3 = document.getElementById("btn3");
// console.log(h1)
// console.log(btn1);
// console.log(btn2);
// console.log(btn3);
// btn2.addEventListener("click",function(){
//     h1.innerHTML++
//     h1.style.backgroundColor = "green"
// })
// btn3.addEventListener("click",function(){
//     h1.innerHTML--
//     h1.style.backgroundColor = "red"
// })
// btn1.addEventListener("click" , function(){
//     h1.innerHTML = 0
//     h1.style.backgroundColor = "white"
// })


// // 8
// btn1 = document.getElementById("btn1")
// btn2 = document.getElementById("btn2")
// btn1.addEventListener("click",function(){
//     document.body.style.backgroundColor="black"
//     btn1.style.color = "white"
//     btn1.style.backgroundColor="pink"
// })
// btn2.addEventListener("click",function(){
//     document.body.style.backgroundColor="white"
//     btn2.style.color="black"
//     btn2.style.backgroundColor="red"
// })

// 8
// let btn = document.getElementById("btn");
// let para = document.getElementById("para");
// btn.addEventListener("click",changetheme)
// let isLight = true
// function changetheme(){
//     if(isLight){
//         para.style.color = "white";
//         btn.style.color="white"
//         btn.style.backgroundColor="black";
//         document.body.style.backgroundColor="black";
//         btn.innerHTML="DARK";
//         isLight=false;
//     }
//     else{
//         para.style.color="black";
//         btn.innerHTML="LIGHT";
//         btn.style.color="black";
//         btn.style.backgroundColor="white";
//         document.body.style.backgroundColor="white";
//         isLight=true;
//     }
// }


// //9
// let btn = document.getElementById("btn")
// console.log(btn)
// btn.addEventListener("click" ,random)
// let ar=[{qoutes:"1" , author:"1"},{qoutes:"2" , author:"2"},{qoutes:"3" , author:"3"},{qoutes:"5" , author:"5"},{qoutes:"6" , author:"6"},{qoutes:"7" , author:"7"},{qoutes:"8" , author:"8"},{qoutes:"9" , author:"9"},{qoutes:"10" , author:"10"}]
// function random(){
//     let ind = Math.floor(Math.random()*10)
//     para.innerHTML=`<p> qoutes:${ar[ind].qoutes} </p>
//     <p> author:${ar[ind].author}</p>`
// }


