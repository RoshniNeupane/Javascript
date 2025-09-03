const selectionButtons=document.querySelectorAll('[data-selection]')
const SELECTIONS=[
    {name:'rock',
     emoji:'✊',
    beats:'scissors'},
    {name:'paper',
      emoji:'🖐️' ,
   beats:'rock'},
   {name:'scissor',
   emoji:'✌️',
  beats:'paper'},
]
selectionButtons.forEach(selectionButton=>{
    selectionButton.addEventListener('click',e=> {
        const selectionName=selectionButton.dataset.selection
       const selection= SELECTIONS.find(selection=> selection.name==selectName)
        makeSelection(selectionName)
    })
})
function makeSelection(slection){
    const computerSelection=randomSelection()
    console.log(computerselection)
}
function randomSelection(){
    const randomIndex =Math.floor(Math.random() *SELECTIONS.length)
    return SELECTIONS[randomIndex]
}
