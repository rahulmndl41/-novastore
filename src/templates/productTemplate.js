javascript
import Handlebars from "handlebars";

// Register custom currency helper
Handlebars.registerHelper("formatCurrency", function(price) {
    return "$" + Number(price).toFixed(2);
});

// Register discount helper
Handlebars.registerHelper("formatDiscount", function(discount) {
    return Number(discount).toFixed(2) + "%";
});

// Register rating helper
Handlebars.registerHelper("formatRating", function(rating) {
    return Number(rating).toFixed(1);
});

// Register stock helper
Handlebars.registerHelper("stockStatus", function(stock) {
    return stock > 0 ? "In Stock" : "Out of Stock";
});

// Product HTML template
const productTemplate = ` <
div class = "product-layout" >

    <!-- Product Gallery -->
    <
    div class = "product-gallery" >

    <
    div class = "main-image-container" >

    <
    span class = "image-badge" >
    BEST SELLER <
    /span>

<
img
src = "{{thumbnail}}"
alt = "{{title}}"
class = "main-product-image" /
    >

    <
    /div>

<
/div>

<!-- Product Information -->
<
div class = "product-information" >

    <
    div class = "product-brand" > {
        { brand } } <
    /div>

<
h1 class = "product-title" > {
        { title } } <
    /h1>

<!-- Rating Section -->
<
div class = "rating-section" >

    <
    span class = "stars" > ★★★★★ < /span>

<
span > {
        { formatRating rating } } <
    /span>

<
span > {
    { reviews.length } }
Customer Reviews
    <
    /span>

<
/div>

<!-- Product Description -->
<
p class = "product-description" > {
        { description } } <
    /p>

<!-- Product Price -->
<
div class = "price-container" >

    <
    div class = "current-price" > {
        { formatCurrency price } } <
    /div>

<
div class = "discount-badge" > {
    { formatDiscount discountPercentage } }
OFF
    <
    /div>

<
/div>

<!-- Stock Information -->
<
div class = "stock-information" >

    <
    span class = "stock-text" > {
        { stockStatus stock } } <
    /span>

<
span >
    ({
            { stock } }
        units available) <
    /span>

<
/div>

<!-- Product Tags -->
<
div class = "product-tags-section" >

    <
    h3 > Product Tags < /h3>

<
div class = "product-tags" >

    {
        {# each tags } }

<
span class = "product-tag {{#if @first}}first-tag{{/if}}" > {
        { this } } <
    /span>

{
    {
        /each}}

        <
        /div>

        <
        /div>

        <!-- Product Actions -->
        <
        div class = "product-actions" >

            <
            button
        class = "add-to-cart-button"
        data - action = "add-cart" {
            {# unless stock } }
        disabled {
            {
                /unless}} >
                ADD TO CART
                    <
                    /button>

                <
                button
                class = "wishlist-button"
                data - action = "wishlist" >
                    ♡
                    <
                    /button>

                <
                /div>

                <!-- Delivery Information -->
                <
                div class = "delivery-information" >

                    <
                    div class = "information-item" >

                    <
                    strong >
                    Shipping Information <
                    /strong>

                <
                p > {
                        { shippingInformation } } <
                    /p>

                <
                /div>

                <
                div class = "information-item" >

                    <
                    strong >
                    Return Policy <
                    /strong>

                <
                p > {
                        { returnPolicy } } <
                    /p>

                <
                /div>

                <
                div class = "information-item" >

                    <
                    strong >
                    Warranty <
                    /strong>

                <
                p > {
                        { warrantyInformation } } <
                    /p>

                <
                /div>

                <
                /div>

                <!-- Product Specifications -->
                <
                div class = "additional-details" >

                    <
                    h3 > Product Specifications < /h3>

                <
                div class = "specification-row" >
                    <
                    span > Product ID < /span> <
                    strong > {
                        { id } } < /strong> <
                    /div>

                <
                div class = "specification-row" >
                    <
                    span > SKU < /span> <
                    strong > {
                        { sku } } < /strong> <
                    /div>

                <
                div class = "specification-row" >
                    <
                    span > Brand < /span> <
                    strong > {
                        { brand } } < /strong> <
                    /div>

                <
                div class = "specification-row" >
                    <
                    span > Category < /span> <
                    strong > {
                        { category } } < /strong> <
                    /div>

                <
                div class = "specification-row" >
                    <
                    span > Weight < /span> <
                    strong > {
                        { weight } }
                g < /strong> <
                    /div>

                <
                /div>

                <
                /div>

                <
                /div>
                `;

// Compile Handlebars template
const compiledTemplate = Handlebars.compile(productTemplate);

// Export compiled template
export default compiledTemplate;