// Select id of form
const form = document.querySelector(`form`);

// Select id of input field
const month = document.getElementById(`month`);

// Select id of <h2> tag 
const yearly_income = document.getElementById(`year`);

// Select the element of TAX
const tax = document.getElementById(`tax`);

form.addEventListener(`submit` , (e) => {
    e.preventDefault();

    // Import the value from the input field
    let monthly_income = Number(month.value);

    // Calculate the yearly income
    let yearly = monthly_income * 12;

    // Diaplay the yearly income 
    yearly_income.textContent = `Your yearly income is : ${yearly}`

    // Calculate tax
    if(yearly === 300000){
        tax.textContent = `TAX TO BE PAID : none`;
    }
    else if(yearly > 300000){
        let taxAmount = ((yearly-300000)*0.05)*1.04;
        tax.textContent = `TAX TO BE PAID : ${taxAmount}`;
    }
    else
        tax.textContent = `TAX TO BE PAID : Enter the amount`;
    
    // Reset the form
    form.reset();
})

const clear = () => {
    yearly_income.textContent = `Your yearly income is : `
    tax.textContent = `TAX TO BE PAID : `;
}

month.addEventListener(`click` , clear);