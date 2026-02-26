// Load express
const express = require("express");
const app = express();

// load customer model 

require('./Customer')

// Load mongoose
const mongoose = require("mongoose");

// Load body-parser

const bodyParser = require('body-parser')

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


//Connect




 const uri = "mongodb+srv://mostafa:azer2020@cluster0.piishbl.mongodb.net/Library?appName=Cluster0";
 mongoose.connect(uri)
   .then(() => console.log('Connected to MongoDB !!!'))
   .catch(err => console.error('Could not connect to MongoDB', err));

// route 1    home
 





app.get('/', (req, res) =>{
res. send( "Welcome to customers service !!!")
})



// route 2    insert new customer 


const  Customer=mongoose.model('Customer')
app.post("/customer", (req, res) => {
    var newCustomer = {
    name: req.body.name,
    email: req.body.email
    }

    let customer=new Customer(newCustomer)

    customer.save().then(() => {
    
    console. log("New customer created!")
    res.json({ message: "a new customer added !!!" });
    }).catch((err) => {
    
    if(err){
    
    throw err
    }

   



}) 



})



// route 3 list of customerss


app.get('/customers', (req, res) =>{
  
    Customer.find().then((customers)=>{
      console.log(customers)
      res.json({ 'customers': customers });
    
    })
    
      })
    
    
    // route 4 getcustomerbyid
    
    
    app.get('/customers/:id', (req, res) =>{
      
      Customer.findById(req.params.id).then((customer)=>{
        if(customer)
        {
          res.json({ "customer": customer });
        }
      
      })
      
        })
    
      // route 5 delete 
    
        app.delete('/customers/:id', (req, res) =>{
      
          Customer.findOneAndRemove(req.params.id).then(()=>{
            
              res.json({ "msg": "customer deleted" });
          
          
          })
          
            })






// Only start server if not running in Vercel
if (process.env.NODE_ENV !== 'production') {
  app.listen(5555, () =>console.log("Up and running! -- This is our customers service"));
}

// Export for Vercel
module.exports = app;
