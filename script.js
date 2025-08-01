const date = document.getElementById("date");
const d = new Date();
date.innerHTML += d;
const url = "https://m1-oral-test-zpil.onrender.com/jobs";
const jobsContainer = document.getElementById("jobs-list");
let page = 1;
let keyword = "" ;
const renderJobs = (data)=>{
    const titleJobs = `<li>${data.title}</li>`
    jobsContainer.innerHTML += titleJobs;
}
const getAllJobs = async ()=>{

    const res = await fetch(`${url}?_page=${page}&_limit=10&q=${keyword}`);
    const data = await res.json();
    console.log(data);
    jobsContainer.innerHTML = "";
    data.forEach(renderJobs)

}

document.getElementById("next").addEventListener("click",()=>{ 
    page++;
    getAllJobs();
   
})
document.getElementById("previous").addEventListener("click", ()=>{
    
    if(page > 1){
        page--;
        getAllJobs()
    }
})
document.getElementById("btnSearch").addEventListener("click",async()=>{
    keyword = document.getElementById("search").value.trim() ;
    getAllJobs();
    
})
getAllJobs();