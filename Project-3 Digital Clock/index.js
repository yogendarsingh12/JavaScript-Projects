let clock= document.querySelector('.clock')
console.log(clock);

setInterval(()=>{
    let date=new Date()
    let currentDatetime=date.toLocaleTimeString()
    //console.log(date.toLocaleTimeString())
    clock.innerHTML=currentDatetime
},1000)