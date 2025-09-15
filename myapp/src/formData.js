export const userForm = [
    {
        id: 1,
        label: "firstName",
        name: "FirstName",
        type: "text",
        placeholder: "John"
    },
    {
        id: 2,
        label: "lastName",
        name: "LastName",
        type: "text",
        placeholder: "Doe"
    },
    {
        id: 3,
        label: "email",
        name: "Email",
        type: "text",
        placeholder: "JohnDoe@gmail.com"
    },
    {
        id: 4,
        label: "role",
        name: "Role",
        type: "select",
        options: ["admin", "user"],
        placeholder: "user",
    },
    {
        id: 5,
        label: "followers",
        name: "Followers",
        type: "text",
        placeholder: "3.4k"
    },
    {
        id: 6,
        label: "points",
        name: "Points",
        type: "text",
        placeholder: "13k"
    },
    {
        id: 7,
        label: "isTop",
        name: "isTop",
        type: "checkbox",
        title: "is this a top user?"
    },
    {
        id: 8,
        label: "suspended",
        name: "Suspended",
        type: "checkbox",
        title: "is this user suspended?"
    },
    {
        id: 9,
        label: "password",
        name: "Password",
        type: "password",
        placeholder: "********"
    },
    
]
export const productForm = [
    {
        id: 1,
        label: "name",
        name: "Name",
        type: "text",
        placeholder: "Icy Fashion House"
    },
    {
        id: 2,
        label: "categorySlug",
        name: "Category",
        type: "select",
        options: ["restaurants", "tech", "health", "fashion"],
        placeholder: "restaurants",
    },
    {
        id: 3,
        label: "distance",
        name: "Distance",
        type: "text",
        placeholder: "12km"
    },
    {
        id: 4,
        label: "lat",
        name: "Latitude",
        type: "number",
        placeholder: "4.3122"
    },
    {
        id: 5,
        label: "lng",
        name: "Longitude",
        type: "number",
        placeholder: "4.3122"
    },
    {
        id: 6,
        label: "rating",
        name: "Rating",
        type: "number",
        placeholder: "4.3",
        max: 10,
        min: 0,
    },
    {
        id: 7,
        label: "editorsChoice",
        name: "Editor's Choice",
        type: "checkbox",
        title: "is this business editor's choice?"
    },
    {
        id: 8,
        label: "isJustListed",
        name: "Just Listed",
        type: "checkbox",
        title: "is this business just listed?"
    },
    {
        id: 9,
        label: "recommeded",
        name: "Recommended",
        type: "checkbox",
        title: "is this business recommended?"
    },
    {
        id: 10,
        label: "description",
        name: "Description",
        type: "textarea",
        placeholder: "Write a business description..."
    },
    
]