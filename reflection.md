How did you dynamically create and append new elements to the DOM?
I used document.createElement('li') and then filled it with content. 

What steps did you take to ensure accurate updates to the total price?
I saved the price of the product, parsed into float and used updateTotalPrice function. 

How did you handle invalid input for product name or price?
if used an if function to see if the input is empty, sent an alert and returned if there is no value. 

What challenges did you face when implementing the remove functionality?

1. passing the function to the listener, calculating total correctly after removing an item. 