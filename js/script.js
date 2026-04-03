//  <ul>
            // <li class="flex">
            //     <span>drink :99botle</span><span>&#86;</span><span>&#88;</span>
            // </li>
//         </ul>

let addtask = () =>{
    console.log("test");
    
    let task = document.getElementById("task").value;

    let li = document.createElement("li")

     let spanfortext = document.createElement("span")
      let spanfordone = document.createElement("span")
       let spanfordelete = document.createElement("span")
        let div = document.createElement("div")
console.log(li,spanfordelete,spanfordelete,div);

        spanfortext.textContent = task;
        spanfordone.textContent = "v";
        spanfordelete.classList.add("del");
        li.appendChild(spanfortext);
        div.appendChild(spanfordone);
        div.appendChild(spanfordelete);
        li.appendChild(div);
       
        li.classList.add="flex"
        document.getElementById("task").value = ""; 
        
        document.getElementById("list").appendChild(li)

}
document.getElementById("add").addEventListener('click',addtask);

let done = (icondone) =>{
    console.log(icondone .innerHtml .paretnode.pearetnode);
    parentnode.parentnode.Firstchild.style.textdecoracion = "text-throught"
    .icondone.style.invisibility = "hidden"
    
}
let dell = (icondell) =>{
    console.log(icondone .innerHtml);
    
}