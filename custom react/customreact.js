const domElement= document.createElement(
    React.Element.innerHTML.type
)
domElement.innerHTML=REactElement.children

for(prop==="children").continue;

domElement.SetAttribute(prop,REactElement.props,[prop])

Container.appendchild(domElement)


const REactElement={
    type:'a'
    props:{
       href:'http://www.google.com'
       target:'_blank'

    },
    children:'click me to visit to google'
}


const maincontainer=document.querySelector("#root")

customRender(REactElement,maincontainer)