const express = require("express");
const app = express();
const port = 2500;
let users = [];



const states = [
{
  state: "Oyo",
  capital: "Ibadan",
  governor: "Seyi Makinde",
  population: "8400000",
  motto: "Pace Setter State"
},
{
  state: "Ogun",
  capital: "Abeokuta",
  governor: "Dapo Abiodun",
  population: "6200000",
  motto: "Gateway State"
},
{
  state: "Osun",
  capital: "Osogbo",
  governor: "Ademola Adeleke",
  population: "4800000",
  motto: "State of the Living Spring"
},
{
  state: "Ondo",
  capital: "Akure",
  governor: "Lucky Aiyedatiwa",
  population: "5100000",
  motto: "Sunshine State"
},
{
  state: "Ekiti",
  capital: "Ado-Ekiti",
  governor: "Biodun Oyebanji",
  population: "3400000",
  motto: "Land of Honour and Integrity"
},
{
  state: "Kwara",
  capital: "Ilorin",
  governor: "AbdulRahman AbdulRazaq",
  population: "3300000",
  motto: "State of Harmony"
},
{
  state: "Kogi",
  capital: "Lokoja",
  governor: "Usman Ododo",
  population: "4700000",
  motto: "The Confluence State"
},
{
  state: "Edo",
  capital: "Benin City",
  governor: "Godwin Obaseki",
  population: "5200000",
  motto: "Heartbeat of the Nation"
},
{
  state: "Delta",
  capital: "Asaba",
  governor: "Sheriff Oborevwori",
  population: "5900000",
  motto: "The Big Heart"
},
{
  state: "Rivers",
  capital: "Port Harcourt",
  governor: "Siminalayi Fubara",
  population: "7100000",
  motto: "Treasure Base of the Nation"
},
{
  state: "Bayelsa",
  capital: "Yenagoa",
  governor: "Douye Diri",
  population: "2400000",
  motto: "Glory of All Lands"
},
{
  state: "Akwa Ibom",
  capital: "Uyo",
  governor: "Umo Eno",
  population: "5500000",
  motto: "Land of Promise"
},
{
  state: "Cross River",
  capital: "Calabar",
  governor: "Bassey Otu",
  population: "4100000",
  motto: "The People's Paradise"
},
{
  state: "Enugu",
  capital: "Enugu",
  governor: "Peter Mbah",
  population: "4700000",
  motto: "Coal City State"
},
{
  state: "Anambra",
  capital: "Awka",
  governor: "Chukwuma Soludo",
  population: "6200000",
  motto: "Light of the Nation"
},
{
  state: "Imo",
  capital: "Owerri",
  governor: "Hope Uzodinma",
  population: "5400000",
  motto: "Eastern Heartland"
},
{
  state: "Abia",
  capital: "Umuahia",
  governor: "Alex Otti",
  population: "3800000",
  motto: "God’s Own State"
},
{
  state: "Kaduna",
  capital: "Kaduna",
  governor: "Uba Sani",
  population: "8900000",
  motto: "Centre of Learning"
},
{
  state: "Kano",
  capital: "Kano",
  governor: "Abba Kabir Yusuf",
  population: "13000000",
  motto: "Centre of Commerce"
}

];


app.get("/", (req, res) => {
  res.send(states)
});


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});