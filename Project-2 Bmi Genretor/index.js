let form = document.querySelector('form')


form.addEventListener('submit', (e) => {
    e.preventDefault()
    let height = parseInt(document.querySelector('#height').value)
    let weight = parseInt(document.querySelector('#weight').value)
    let result = document.querySelector('#result')


    if (height === '' || height < 0 || isNaN(height)) {
        result.innerHTML = `please give a valid height ${height}`
    } else if (weight === '' || weight < 0 || isNaN(weight)) {
        result.innerHTML = `please give a valid weight ${weight}`
    }
    else {
        const bmi = (weight/((height * height) / 10000)).toFixed(2)
        if(bmi>24.9){
         result.innerHTML = `<span>bmi is OverWeight   ${bmi} </span>`
            
        }
        else if(bmi>18.6&&bmi<=24.9){
        result.innerHTML = `<span>$ Your Bmi in Normal Range ${bmi} </span>`
        }
        else{
        result.innerHTML = `<span>Your BMI is Under Weight  ${bmi} </span>`

        }
        
    }


})