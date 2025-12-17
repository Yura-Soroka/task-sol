function randomUserList(){
  const statusPriority = {
    vip: 1,
    gold: 2,
    usual: 3
  }
  const listOfUsers = []

   while (listOfUsers.length !== 10) {
    listOfUsers.push(createUser())
   }

   listOfUsers.sort((a, b) => {
    const dateA = a.date.split(".").reverse()
    const dateB = b.date.split(".").reverse()

    if (dateA < dateB) {
      return -1
    }

    if (dateA > dateB) {
      return 1
    }
    return 0
   })
   
   listOfUsers.sort((a, b)=> {
    pA = statusPriority[a.status]
    pB = statusPriority[b.status]

    if (pA !== pB) {
      return pA - pB
    }

    if (a < b) {
    return -1;
    }
    if (a > b) {
      return 1;
    }
    return 0;
   })


  

   return  listOfUsers
}


function createUser() {
  const stausList = ["vip", "gold", "usual"]
  const year = 1900 + Math.floor(Math.random() * 125 )
  let mounth = 1 + Math.floor(Math.random() * 12 )
  let day;

  if ([1,3,5,7,8,10,12].includes(mounth)) {
     day = 1 + Math.floor(Math.random() * 31)
  }

  else {
     day = 1 + Math.floor(Math.random() * 30)
  }

  if (mounth === 2) {
     day = 1 + Math.floor(Math.random() * 27)
  }

  if (mounth === 2 && year % 4 && year !== 1900) {
     day = 1 + Math.floor(Math.random() * 28)
  }

  if (String(day).length != 2) {
    day = "0" + day
  }

  if (String(mounth).length != 2) {
    mounth = "0" + mounth
  }

  const object = {
    status: stausList[Math.floor(Math.random() * stausList.length)],
    date: `${day}.${mounth}.${year}`,
  }

  return object
}

console.log(randomUserList())