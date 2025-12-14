class RelativeMouseTrackerElement{
    element;
    x;
    y;
    onMouseMove;
    onMouseOff;
    constructor(element, onMouseMove, onMouseOff = null){
        this.element = element;
        this.onMouseMove = onMouseMove;
        this.onMouseOff = onMouseOff
        this.getPos();
    }
    getPos = function(){
        let pos = this.element.getBoundingClientRect();
        this.x = pos.left + (pos.width / 2);
        this.y = pos.top + (pos.height / 2);
    }
    
    sendDifference = function(x, y){
        this.onMouseMove(x - this.x, y - this.y);
    }
    mouseOff = function(){
        if (this.onMouseOff !== null)
            this.onMouseOff();
    }
}

class RelativeMouseTracker{
    mouseX;
    mouseY;
    moveFunc = undefined;
    elements = [];
    constructor(mouseExtents = undefined){
        if (mouseExtents === undefined){
            document.addEventListener('mousemove', (e) =>{this.#mouseMoved(e);});
            document.addEventListener('mouseleave', (e) =>{this.#mouseOff(e);});
        }else{
            mouseExtents.addEventListener('mousemove', (e) =>{this.#mouseMoved(e);});
            mouseExtents.addEventListener('mouseleave', (e) =>{this.#mouseOff(e);});
        }

        window.addEventListener('resize', () => {this.#getElementsPos();});
        window.addEventListener('scroll', () => {this.#getElementsPos();});
    }

    addTrackedElement = function(element, onMouseMove, onMouseOff = null){
        let newElement = new RelativeMouseTrackerElement(element, onMouseMove, onMouseOff);
        this.elements.push(newElement);
    }
    #getElementsPos(){
        if (this.elements.length === 0)
            return;

        for (let i = 0; i < this.elements.length; i++)
            this.elements[0].getPos();
    }

    #mouseMoved(e){
        for (let i = 0; i < this.elements.length; i++)
            this.elements[i].sendDifference(e.clientX, e.clientY);
    }

    #mouseOff(e){
        for (let i = 0; i < this.elements.length; i++)
            this.elements[i].sendDifference(-1, 0);
    }
}