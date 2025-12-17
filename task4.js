function isNotEmptyArray(data){
  if (Array.isArray(data) && data.length === 0) {
    return -1
  }

  return data
}

console.log(isNotEmptyArray([]))