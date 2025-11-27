export const BASEURL="/api/";
export function Apicall(reqmethod, url, data, responseHandler)
{
    // Prepend BASEURL if url doesn't start with http
    if (!url.startsWith('http')) {
        url = BASEURL + url;
    }

    // Get JWT token from session
    const token = getSession("crsid");

    const headers = {
        'content-type': 'application/json',
        'Accept': 'application/json'
    };

    // Add Authorization header if token exists
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    var option;
    if(reqmethod === "GET" || reqmethod === "DELETE")
        option = {
            method: reqmethod,
            headers: headers
        };
    else
        option = {
            method: reqmethod,
            headers: headers,
            body: data
        };

    fetch(url, option)
        .then(response => { 
            if (!response.ok) {
                // Handle different error status codes
                if (response.status === 500) {
                    throw new Error("500::Internal Server Error. Please check if the backend server is running and properly configured.");
                }
                throw new Error(response.status + "::" + response.statusText); 
            }
            return response.text(); 
        }) 
        .then(data => responseHandler(data)) 
        .catch(error => {
            console.error("API Error:", error);
            responseHandler(error.message);
        }); 
}

export function setSession(sesname,sesvalue,expday)
{
    let d=new Date();
    d.setTime(d.getTime()+expday*24*60*60*1000);
    // Only use secure flag for HTTPS
    const secureFlag = window.location.protocol === 'https:' ? ';secure' : '';
    document.cookie=`${sesname}=${sesvalue};expires=${d.toUTCString()};path=/${secureFlag}`;
}
export function getSession(sesname)
{
    let decodedCookie = decodeURIComponent(document.cookie);
    let cookieData = decodedCookie.split(';');
    for(let cookie of cookieData) {
        let trimmedCookie = cookie.trim();
        if(trimmedCookie.startsWith(sesname + '=')) {
            return trimmedCookie.substring(sesname.length + 1);
        }
    }
    return "";
}
