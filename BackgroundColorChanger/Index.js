let btns=document.querySelectorAll('.btn')
let body=document.querySelector('body')


btns.forEach((btn)=>{
    btn.addEventListener('click',(e)=>{
        if(e.target.id==='blue'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='green'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='yellow'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='red'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='pink'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='orange'){
            body.style.backgroundColor=e.target.id;
            btn.style.backgroundColor=e.target.id;
        }
        if(e.target.id==='dark'){
            body.style.backgroundColor="black";
            btn.style.backgroundColor="black";
            btn.style.color="white"
        }
    })
})

