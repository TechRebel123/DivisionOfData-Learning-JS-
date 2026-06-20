let Username;
let Email;
let FirstName;
let LastName;
let Domain;
let EmailName;
const SubmitBtn = document.getElementById("Submit");

SubmitBtn.onclick = function(){
    Username = document.getElementById("Name").value;
    Email = document.getElementById("Email").value;
    if(Username=="" || Email==""){
        document.getElementById("Error").textContent = "Username or Email cannot be empty!";
    }
    else{
        if(Username==""){
            document.getElementById("Error").textContent = "Username cannot be empty!";
        }
        else{
            Username = Username.trim();
            if(Username.charAt(0)==""){
                document.getElementById("Error").textContent = "You cannot use ' ' as a Username!";
            }
            else{
                if(Username.indexOf(' ') + 1 == ''){
                FirstName = Username;
                }    
                else{
                    FirstName = Username.slice(0, Username.indexOf(' ')); //get the first part
                    FirstName = FirstName.toLowerCase();        //make it all lowercase
                    let FirstLetterOfFirstName;
                    FirstLetterOfFirstName = FirstName.charAt(0).toUpperCase(); //make first letter uppercase
                    FirstName = FirstLetterOfFirstName + FirstName.slice(1);    //final word
                }

                LastName = Username.slice(Username.indexOf(' ') + 1);
                    if(Username.indexOf(' ') + 1 == ''){
                    LastName = "Empty!"
                    }
                    else{
                        LastName = LastName.toLowerCase();
                        LastName = LastName.trim();
                        let FirstLetterOfLastName;
                        FirstLetterOfLastName = LastName.charAt(0).toUpperCase();
                        LastName = FirstLetterOfLastName + LastName.slice(1);
                        
                    }
                document.getElementById("Username").textContent = `Your Username is ${Username}`;
                document.getElementById("FirstName").textContent = `Your FirstName is ${FirstName}`;
                document.getElementById("LastName").textContent = `Your LastName is ${LastName}`;
            }
            
        }

        if(Email==""){
            document.getElementById("Error").textContent = "Email cannot be empty!"; //stop
        }
        else{                       //proceed
            Email = Email.trim();
            if(Email.charAt(0)==""){
                document.getElementById("Error").textContent = `Email cannot be whitespaces!`; //stop
            }
            else{                   //proceed
                if(Email.includes(" ")){
                    document.getElementById("Error").textContent = "Email cannot contain a whitespace!"; //stop
                }
                else{               //proceed
                    if(Email.includes("@")){        //proceed
                        if (Email.indexOf("@") !== Email.lastIndexOf("@")){
                            document.getElementById("Error").textContent = "Invalid Email"; //stop
                        }
                        else{       //proceed
                            EmailName = Email.slice(0, Email.indexOf("@"));
                            Domain = Email.slice(Email.indexOf("@") + 1);
                            document.getElementById("EmailName").textContent = `Your EmailName is ${EmailName}`;
                            document.getElementById("Domain").textContent = `The Domain of your Email is ${Domain}`;
                        }
                    }   
                    else{
                        document.getElementById("Error").textContent = "Invalid Email!"; //stop
                    }
                }
            }
        }
        
    }
    
    document.getElementById("H1").textContent = "";   
    document.getElementById("Name").style.display = "none";
    document.getElementById("Email").style.display = "none";
    document.getElementById("Submit").style.display = "none";
    document.getElementById("NameLabel").textContent = "";           
    document.getElementById("EmailLabel").textContent = "";
}







/*Username = Username.toLowerCase();
        let FirstLetter;
        FirstLetter = Username.charAt(0).toUpperCase();
        Username = FirstLetter + Username.slice(1);
*/


/*else{
            Email = Email.trim();
            if(Email.charAt(0) == ""){
                document.getElementById("Error").textContent = "You cannot use ' ' as an Email!";
            }
            else{

                if(Email.includes("@")){
                    if (Email.indexOf("@") !== Email.lastIndexOf("@")){
                        if(Email.includes(" ")){
                        document.getElementById("Error").textContent = "Invalid Email!";
                    }
                        else{
                        EmailName = Email.slice(0, Email.indexOf("@"));
                        Domain = Email.slice(Email.indexOf("@") + 1);
                        document.getElementById("EmailName").textContent = `Your EmailName is ${EmailName}`;
                        document.getElementById("Domain").textContent = `The Domain of your Email is ${Domain}`;
                        }
                }   
                    
                else{
                    document.getElementById("Error").textContent = "Invalid Email!";
                }
                }
            }
        }
*/

/*document.getElementById("H1").textContent = "";   
    document.getElementById("Name").style.display = "none";
    document.getElementById("Email").style.display = "none";
    document.getElementById("Submit").style.display = "none";
    document.getElementById("NameLabel").textContent = "";           
    document.getElementById("EmailLabel").textContent = "";
*/


/*


1. Email cannot be empty
2. Email cannot be a white space
3. Email cannot contain spaces
4. Email must have one @
5. Email cannot have more than one @




*/


