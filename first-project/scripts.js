const convert = document.getElementById("convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertValues() {
    const inputCurrencyValue = document.querySelector('.input-currency').value
    const currencyValueToConvert = document.querySelector("#real");
    const currencyValueConverted = document.querySelector("#dolar");

    const dolarToday = 5.38
    const euroToday = 6.27
    const libraToday = 7.24
    const bitcoinToday = 489.423

currencyValueToConvert.innerHTML = new Intl.NumberFormat(
    "pt-BR", {
        style: "currency",
        currency: "BRL"
    }
).format(inputCurrencyValue)

if (currencySelect.value == "usd") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
        "en-US", {
            style: "currency",
            currency: "USD"
        }
    ).format(inputCurrencyValue / dolarToday)  

}

if (currencySelect.value == "eur") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
        "de-DE", {
            style: "currency",
            currency: "EUR"
        }
    ).format(inputCurrencyValue / euroToday)
}

if (currencySelect.value == "lbEtl") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
        "en-GB", {
            style: "currency",
            currency: "GBP"
        }
    ).format(inputCurrencyValue / libraToday)
}

if (currencySelect.value == "lbEtl") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
        "en-GB", {
            style: "currency",
            currency: "GBP"
        }
    ).format(inputCurrencyValue / libraToday)
}

if (currencySelect.value == "bit") {
    currencyValueConverted.innerHTML = new Intl.NumberFormat(
        "pt-BR", {
            style: "currency",
            currency: "BTC"
        }
    ).format(inputCurrencyValue / bitcoinToday)
}
}

convert.addEventListener("click", convertValues)
currencySelect.addEventListener("change", function() {
    let moneyImg = document.getElementById('secondImg')
    let textCurrency = document.getElementById('valorAlterado')
    let currency = document.getElementById('dolar')

    if (currencySelect.value == "usd") {
    moneyImg.src = './assets/img/estados-unidos.png'
    textCurrency.innerText = "Dolar"
    currency.innerText = "US$ 0.0"
    }
    if (currencySelect.value == "eur") {
    moneyImg.src = './assets/img/euro.png'
    textCurrency.innerText = "Euro"
    currency.innerText = "0,00 €"
    }
    if (currencySelect.value == "lbEtl") {
    moneyImg.src = './assets/img/libra.png'
    textCurrency.innerText = "Libra"
    currency.innerText = "£0"
    }
    if (currencySelect.value == "bit") {
    moneyImg.src = './assets/img/bitcoin.png'
    textCurrency.innerText = "Bitcoin"
    currency.innerText = "BTC 0"
    }
})