class RelativeMouseTrackerElement{
    element;
    x;
    y;
    callback;
    constructor(element, callback){
        this.element = element;
        this.callback = callback;
        this.getPos();
    }
    getPos = function(){
        let pos = this.element.getBoundingClientRect();
        this.x = pos.left;
        this.y = pos.top;
    }
    
    sendDifference = function(x, y){
        this.callback(x - this.x, y - this.y);
    }
}

class RelativeMouseTracker{
    mouseX;
    mouseY;
    moveFunc = undefined;
    elements = [];
    constructor(mouseExtents = undefined){
        if (mouseExtents === undefined)
            document.addEventListener('mousemove', (e) =>{this.#mouseMoved(e);});
        else
            mouseExtents.addEventListener('mousemove', (e) =>{this.#mouseMoved(e);});

        window.addEventListener('resize', this.#getElementsPos);
        window.addEventListener('scroll', this.#getElementsPos);
    }

    addTrackedElement = function(element, func){
        let newElement = new RelativeMouseTrackerElement(element, func);
        this.elements.push(newElement);
    }
    #getElementsPos(){
        if (mouseX === undefined || this.elements.length === 0)
            return;

        for (let i = 0; i < this.elements.length; i++)
            this.elements[0].getPos();
    }

    #mouseMoved(e){
        for (let i = 0; i < this.elements.length; i++)
            this.elements[i].sendDifference(e.clientX, e.clientY);
    }
}