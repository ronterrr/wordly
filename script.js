let searchForm = document.getElementById("search-entry");
let userEntry = document.getElementById("user-entry");
let searchResults = document.getElementById("search-results");

async function wordSearch(searchTerm){
    try{

        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${searchTerm}`);
    
        if(!response.ok){
            throw new Error(`HTTP error! status: ${(await response).status}`)
        }

        const data = await response.json();
        console.log("Search Successful.");
        
        let resultCount = data.length;

        console.log(`${resultCount} ${resultCount == 1 ? "result" : "results"} found.`);

        return data;

    } catch(e){
        console.log("Search unsuccessful. ", e);

        return "SEARCH-ERROR";
    }
}

function infoDisplay(data){
    if(data == "SEARCH-ERROR"){
        searchResults.innerHTML = `
            <h5>No results. </h5>
        `;
    } else{
        let searchCount = data.length;
        searchResults.innerHTML = `
            <h5>${searchCount} ${searchCount == 1 ? "result" : "results"} found for <i>${data[0].word}</i>.</h5>
        `;

        for(let i = 0; i<searchCount; i++){
            let temp = "";

            temp = `
                <h2>${i+1}. ${data[i].word}</h2>
            `;

            for(let j = 0; j<data[i].meanings.length; j++){
                
                temp += `<h4><i>${data[i].meanings[j].partOfSpeech}</i></h4>`;

                for(let k = 0; k<data[i].meanings[j].definitions.length; k++){
                temp += `
                    <p>-${data[i].meanings[j].definitions[k].definition}</p>
                `;

                if(data[i].meanings[j].definitions[k].synonyms != ""){
                    temp += `<h5>synonyms:`;

                    for(let l = 0; l<data[i].meanings[j].definitions[k].synonyms.length; l++){

                        if(l!=data[i].meanings[j].definitions[k].synonyms.length-1){
                            temp += ` ${data[i].meanings[j].definitions[k].synonyms[l]}, `;
                        } else{
                            temp += ` ${data[i].meanings[j].definitions[k].synonyms[l]}.`;
                        }
                    }

                    temp += "</h5>"
                }

                }
            }

            searchResults.innerHTML += temp;
        }
    }
}

searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    let data = await wordSearch(userEntry.value);

    infoDisplay(data);

    userEntry.value = "";
})