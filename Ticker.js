class Ticker{
        callbacks = [];
        time = 1000;
        tickEvent;
        tickFirst;
        isTicking = true;
        constructor(time, tickFirst = true){
            this.time = time;
            this.tickFirst = tickFirst;
            if (tickFirst) 
                this.tick();
            else 
                this.tickEvent = setTimeout(() => {this.tick()}, this.time);
        }
        updateTime = function(time){
            this.time = time;
        }
        subscribeToTick = function(callback){
            this.callbacks.push(callback);
        }
        tick = function(){
            if (!this.isTicking) 
                return;
            for (let i = 0; i < this.callbacks.length; i++) {
                this.callbacks[i]();
            }
            setTimeout(()=>{this.tick()}, this.time);
        }
        stop = function(){
            this.isTicking = false;
            clearTimeout(this.tickEvent);
        }
        start = function(){
            this.isTicking = true;
            if (this.tickFirst) 
                this.tick();
            else
                this.tickEvent = setTimeout(() => {this.tick()}, this.time);
        }
        pauseFor = function(time){
            this.stop();
            setTimeout(() => {this.start();}, time);
        }
    }