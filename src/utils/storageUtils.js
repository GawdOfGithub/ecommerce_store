export const loadFromStorage = (key)=>
{
  try{
    const serializedState =localStorage.getItem(key)

    if (serializedState==null){
      return undefined 
    }
    return JSON.parse(serializedState)

  }
  catch(e){
    return undefined 
  }
}

export const saveToStorage = (key,state)=>
{
    try{
    const serializedState = JSON.stringify(state)
    localStorage.setItem(key,serializedState)
    }
    catch(e){
        console.warn("Wasn't able to save the state to localstorage")
    }
    

}
