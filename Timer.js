const data = document.getElementById("sum")
        let count=1
        let hi
        function Sat(){
            btn1.style="background-color:green"
            btn3.style="backgorund-color:white"
            hi=setInterval(()=>{
            console.log(count)
            count=count+1
            data.innerHTML=count
        },1000)
        }
        function sto(){
            btn1.style="background-color:white"
            btn2.style="background-color:red"
            clearInterval(hi)
        }
        function re(){
            btn2.style="background-color:white"
            btn3.style="background-color:yellow"
            clearInterval(hi)
            count=0
            data.innerHTML=count
            Sat()
        }