const parent = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child1"
    }, [
        React.createElement("h1", {
            className: "heading"
        }, "Hello World from React"),
        React.createElement("h2", {}, "This is a subheading")
    ], React.createElement("div", {
        id: "child2"
    }, [
        React.createElement("h1", {
            className: "heading"
        }, "Hello World from React"),
        React.createElement("h2", {}, "This is a subheading")
    ]))
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

//# sourceMappingURL=React.6bd02f5a.js.map
