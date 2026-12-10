// CodeLens: write your own JavaScript here.
// Stage 1: handle form submission, fetch profile data and render it.
// Stage 2: fetch submissions, calculate statistics and render filters.
// Stage 3: contest history, practice suggestions and error handling.
let form = document.querySelector("#search-form")

let URL = "https://codeforces.com/api/"

const getdata = async (handle) => {
    alert("Fetching user data...")
    let response = await fetch(`${URL}user.info?handles=${handle}`)
    let data = await response.json()
    if(!response.ok || data.status !== "OK") {  // the first is for API failure , the later is for invalid request
        throw new Error(data.comment || "Failed to fetch user data")
    }
    else return data
}

const getsubmissions = async (handle) => {
    alert("Fetching submissions...")
    let response = await fetch(`${URL}user.status?handle=${handle}`)
    let data = await response.json()
    if(!response.ok || data.status !== "OK") {
        throw new Error(data.comment || "Failed to fetch submissions")
    }
    return data
}

form.addEventListener("submit" , async (event) => {
    event.preventDefault() 
    let handle = document.querySelector("#handle")
    console.log(handle.value)

    try{
        let data = await getdata(handle.value)
        alert("User data fetched successfully!")
        console.log(data) // if the request failed , error throw hoga

        let name = document.querySelector("#profile-name")
        name.innerText = data.result[0].handle

        let rank = document.querySelector("#rank")
        let x = data.result[0].maxRank
        if(x != undefined) {
            rank.innerText = x.toUpperCase()
        }
        else {
            rank.innerText = "Unrated"
        }

        let rating = document.querySelector("#rating")
        let y = data.result[0].rating
        if(y != undefined) {
            rating.innerText = y
        }
        else {
            rating.innerText = "Unrated"
        }

        let maxrating = document.querySelector("#max-rating")
        let z = data.result[0].maxRating
        if(z != undefined) {
            maxrating.innerText = z
        }
        else {
            maxrating.innerText = "Unrated"
        }

        let submissions = await getsubmissions(handle.value)
        alert("Submissions fetched successfully!")
        console.log(submissions)

        let totalsubmissions = submissions.result.length 
        let submissionsElement = document.querySelector("#total")
        submissionsElement.innerText = totalsubmissions

        // ye wale acsubmission me dikkat ye hai ki mene multiple time ek hi prahsna ko submit kiya ho skta hai
        let acsubmissions = submissions.result.filter((submission) => {
            return submission.verdict === "OK"    
        })
        console.log(acsubmissions)
        let totalac = acsubmissions.length

        let acrate;
        if(totalsubmissions != 0){
            acrate = (totalac / totalsubmissions) * 100
        }
        else {
            acrate = 0
        }
        let acrateElement = document.querySelector("#acceptance")
        acrateElement.innerText = acrate.toFixed(2) + "%"

        // unique solved problems me hame ac vale hi lene hai , and har question ka id alag hota
        let uniqueproblems = new Set()
        acsubmissions.forEach((submission) => {
            uniqueproblems.add(`${submission.problem.contestId}-${submission.problem.index}`)
        })
        let uniqueproblemsElement = document.querySelector("#solved")
        uniqueproblemsElement.innerText = uniqueproblems.size

        let up = new Set() // unique problem tags ke liye
        let ratingmp = new Map()
        acsubmissions.forEach((submission) => {
            let difficulty = submission.problem.rating

            if(ratingmp.has(difficulty) && !up.has(`${submission.problem.contestId}-${submission.problem.index}`)) {
                ratingmp.set(difficulty , ratingmp.get(difficulty) + 1)
                up.add(`${submission.problem.contestId}-${submission.problem.index}`)
            }
            else if(!up.has(`${submission.problem.contestId}-${submission.problem.index}`)) {
                ratingmp.set(difficulty , 1)
                up.add(`${submission.problem.contestId}-${submission.problem.index}`)
            }
        })
        console.log(ratingmp)

        let up2 = new Set() // firse
        let topicmp = new Map()
        acsubmissions.forEach((submission) => {
            let topics = submission.problem.tags
            if(!up2.has(`${submission.problem.contestId}-${submission.problem.index}`)) {
                topics.forEach((topic) => {
                    if(topicmp.has(topic)) {
                        topicmp.set(topic, topicmp.get(topic) + 1)
                    }
                    else {
                        topicmp.set(topic, 1)
                    }
                })
                up2.add(`${submission.problem.contestId}-${submission.problem.index}`)
            }
        })
        console.log(topicmp)


        let difficultybars = document.querySelector("#difficulty")
        difficultybars.innerHTML = ""
        let mx = 0
        ratingmp.forEach((value , key) => { // JS ke map me iterate karte vakt ulta hai
            mx = Math.max(mx , value)
        })

        // since we are chaning width , jo bars hai , voh horizontal banenge
        for(let i = 800 ; i <= 3500 ; i += 100) {
            if(ratingmp.has(i)){
                let value = ratingmp.get(i)
                let width = (value / mx) * 100      // ye gajab cheez hai

                difficultybars.innerHTML += `
                    <div style = "margin-bottom: 12px;">
                        <span>${i}: ${value}</span>

                        <div style="background: #333; height: 10px;">
                            <div style="background: green; width: ${width}%; height: 10px;">
                            </div>
                        </div>
                    </div>
                `
            }
        }

        // isko 2D array me convert kar diya , each element represents [key , val]
        let arr = Array.from(topicmp); // mujhe nhi pata kitne topics honge
        arr.sort((a,b) => b[1] - a[1])  // descending me sort kar diya as per count

        let topicbars = document.querySelector("#topics")
        let mxt = arr.length > 0 ? arr[0][1] : 0 // agar solved hai , toh pehla hi hoga , varna kisi ne solve na kiya ho uska case

        arr.forEach((value) => {
            let width = (value[1] / mxt) * 100
            topicbars.innerHTML += `
                <div style = "margin-bottom: 12px;">
                    <span>${value[0]}: ${value[1]}</span>
                    <div style="background: #333; height: 10px;">
                        <div style="background: blue; width: ${width}%; height: 10px;">
                        </div>
                    </div>
                </div>
            `
        })

    }
    catch(error) {
        alert(error.message)
    }
})