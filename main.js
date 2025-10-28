let btns =document.getElementsByClassName("btn")
let result =document.querySelector(".result")


let arr = Array.from(btns)
let string= "";
arr.forEach(function(ele){
ele.addEventListener("click",function(e){
    if(e.target.value == "AC"){
        string = ""
        result.innerHTML = "0"

    }else if(e.target.value =="DEL"){
        string= string.substring(0,string.length-1)
        result.innerHTML =string
    }else if (e.target.value == "="){
        string = eval(string)
        result.innerHTML= string
    }else {
        string += e.target.value
        result.innerHTML= string
    }


})
})