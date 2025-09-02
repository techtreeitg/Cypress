
// describe('cssLocator',()=>{
//   it("cssLocator",() =>{
    

// //   cy.visit("https://automationpractice.com/")
// // cy.get("#search_query_top").type("T-shirts{enter}")
// // cy.get(".product_list").should("contain.text", "T-shirt")

//   })
// })

describe('cssLocator', () => {
  it("cssLocator", () => {
    cy.visit("https://www.flipkart.com/", { failOnStatusCode: false })   // ⬅️ added option
    // search for T-Shirts
    cy.get(".zDPmFV").type("T-Shirts").click()
    // verify tshirts appear
    cy.get(".MJG8Up").should("contain.text", "tshirt")
  })
})




//  
