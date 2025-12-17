const callBotsArr = [{

sessionId: "f4465250-1066-11eb-a1ba-333704aff6af",
channelId: "543ea1f0-81d8-11e8-99e2-75a22f922020",
companyId: "i14778026796",
botName: "moneybox",
time: 1602677158,
numderBot: 1
}, {
sessionId: "74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5",
channelId: "d79ad580-8432-11e8-8ccb-47a5457db1b2",
companyId: "i14778026796",
botName: "changecrlim",
time: 1602933008,
numderBot: 2
}, {
sessionId: "74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5",
channelId: "d79ad580-8432-11e8-8ccb-47a5457db1b2",
companyId: "i14778026796",
botName: "changecrlim",
time: 1602930478,
numderBot: 3
}, {
sessionId: "74e40bf0-0fbd-11eb-8dcc-39ce21e9ded5",
channelId: "d79ad580-8432-11e8-8ccb-47a5457db1b2",
companyId: "i14778026796",

botName: "partpaym",
time: 1602929458,
numderBot: 4
}, {
sessionId: "eeae0530-1067-11eb-a1ba-333704aff6af",
channelId: "70fff320-42d9-11ea-ac8e-33aee523fe76",
companyId: "i14778026796",
botName: "mainformcurr",
time: 1602835558,
numderBot: 5
}, {
sessionId: "eeae0530-1067-11eb-a1ba-333704aff6af",
channelId: "70fff320-42d9-11ea-ac8e-33aee523fe76",
companyId: "i14778026796",
botName: "formcurr",
time: 1602835258,
numderBot: 6
}]

function sortByBot(data) {
let flag = false
const numberBot = document.getElementById("numberbot")
numberBot.addEventListener("click", () => {
  const sotredArray =  [...data].sort((a,b) => flag ? a.numderBot - b.numderBot : b.numderBot - a.numderBot)

  flag = !flag

  renderTablBody(sotredArray)
})
}

function renderOptionSelector(callBotsArr) {
  const select = document.querySelector("#botSelector")
  const arr = []
  select.innerHTML= ""

  callBotsArr.map((object) => {

  if (!arr.includes(object.botName)) {
    const option = document.createElement('option')
    option.innerHTML = `${object.botName}`
    select.appendChild(option)
    arr.push(object.botName)
    }
  })
}
renderOptionSelector(callBotsArr)

const select = document.querySelector("#botSelector")

select.addEventListener("change", () => {
  const filtered = callBotsArr.filter(object => object.botName === select.value)

  renderTablBody(filtered)
  sortByBot(filtered)
})

function renderTablBody(callBotsArr) {
  const tbody = document.querySelector(".tbl tbody")
  tbody.innerHTML = " "

  callBotsArr.forEach((object) => {
    const tr = document.createElement('tr')

    tr.innerHTML = `<td>${object.sessionId}</td> 
    <td>${object.channelId}</td> 
    <td>${object.companyId}</td> 
    <td>${object.botName}</td> 
    <td>${object.time}</td> 
    <td>${object.numderBot}</td>`
    
    tbody.appendChild(tr)
  })
}

renderTablBody(callBotsArr)



sortByBot(callBotsArr)
