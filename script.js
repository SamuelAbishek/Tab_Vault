const input_btn=document.querySelector("#input-btn");
const delete_btn=document.querySelector("#delete-btn");
const tab_btn=document.querySelector("#tab-btn");
const input_el=document.querySelector("#input-el");
const ul_el=document.querySelector("#ul-el");


let MyLeads=[];

let LeadsFromLocalStorage=JSON.parse(localStorage.getItem("MyLeads"));
console.log(LeadsFromLocalStorage);

if(LeadsFromLocalStorage){
	MyLeads=LeadsFromLocalStorage;
	render(MyLeads);
}


input_btn.addEventListener("click",()=>{
		MyLeads.push(input_el.value);
		input_el.value="";

		localStorage.setItem("MyLeads",JSON.stringify(MyLeads));
		render(MyLeads);
		console.log(localStorage.getItem("MyLeads"));
});

tab_btn.addEventListener("click",()=>{
		chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
		  MyLeads.push(tabs[0].url);
		  localStorage.setItem("MyLeads",JSON.stringify(MyLeads));
		  render(MyLeads);
		});
});

delete_btn.addEventListener("dblclick",()=>{
		localStorage.clear();
		ul_el.textContent=""
		MyLeads=[];
		render(MyLeads);
});

function render(leads){
	let li_string="";
	for(let i=0;i<leads.length;i++){
		// the below used in know as TEMPLATE STRINGS or LITERALS
		li_string += 
		`
		<li>
			<a target='_blank' href='${leads[i]}'>
				${leads[i]}
			</a>
			<button id="clear-btn" value="${i}">
				Clear
			</button>
		</li>
		`
	}
	ul_el.innerHTML=li_string;

	let clear_Btns = document.querySelectorAll("#clear-btn");
	for(let i=0;i<clear_Btns.length;i++){
		clear_Btns[i].addEventListener("dblclick",()=>{
			clear_link(clear_Btns[i].value);
		});
	}
}

function clear_link(ind){
	MyLeads.splice(ind,1);

	localStorage.setItem("MyLeads",JSON.stringify(MyLeads));

	render(MyLeads);
}
