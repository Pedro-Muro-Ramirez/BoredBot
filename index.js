const getData = document.getElementById('get-activity')

getData.addEventListener("click", function(){
    fetch("https://apis.scrimba.com/bored/api/activity")
    .then(Response => Response.json())
    .then(data => {
        document.getElementById('activity-text').textContent = `${data.activity}`
        document.getElementById('title').textContent = `🦾 HappyBot🦿`
        document.querySelector('main').classList.add("fun")
    })
})
