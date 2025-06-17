////////////////////////////////////////////// Hotspots List /////////////////////////////////////////////////

// create a list of hotspots
var infinityrt_hotspotslist = function (listName) {
    this.hslistName = listName;
    this.hsAmount = 0;
    this.hslist = [];
}

// add new hotspot to the list
infinityrt_hotspotslist.prototype.add = function (hotspotObj) {
    if (!(hotspotObj instanceof infinityrt_hotspot)) {
        console.log("add method only takes in infinityrt_hotspot object as argument! Please try .add(new infinityrt_hotspot(obj)); ");
        return;
    }

    // only add a new hotspot if it is not existed in the list
    for (let i = 0; i < this.hslist.length; i++) {
        if (this.hslist[i].hsname === hotspotObj.hsname) {
            return;
        }
    }

    hotspotObj.htmlelement = document.getElementById(hotspotObj.htmlid);
    hotspotObj.registerClickEvent();
    this.hslist.push(hotspotObj);
    this.hsAmount++;
}
infinityrt_hotspotslist.prototype.addFromDom = function (hotspotObj) {
    if (!(hotspotObj instanceof infinityrt_hotspot)) {
        console.log("add method only takes in infinityrt_hotspot object as argument! Please try .add(new infinityrt_hotspot(obj)); ");
        return;
    }

    // only add a new hotspot if it is not existed in the list
    for (let i = 0; i < this.hslist.length; i++) {
        if (this.hslist[i].hsname === hotspotObj.hsname) {
            return;
        }
    }

    hotspotObj.htmlelement = document.getElementById(hotspotObj.htmlid);
    // hotspotObj.registerClickEvent();
    this.hslist.push(hotspotObj);
    this.hsAmount++;
}

// add hotspots from a json file
infinityrt_hotspotslist.prototype.addHotspotsFromFile = function (filename) {
    fetch(filename)
        .then(response => response.json())
        .then(data => {
            console.log('data',data)
            for (let i = 0; i < data.length; i++) {
                this.add(new infinityrt_hotspot(data[i]));
            }
        });

    
}
// add hotspots from a DOM
infinityrt_hotspotslist.prototype.addHotspotsFromDOM = function (className) {
    let hotspots = document.querySelectorAll('.'+className);

    hotspots.forEach(hotspot => {
        let getHotspotInfo = hotspot.getAttribute("data-info");
        let hotspotInfo = JSON.parse(getHotspotInfo);
        // console.log(hotspotInfo)
        this.addFromDom(new infinityrt_hotspot(hotspotInfo));
        this.setSingleHotspotsActive(hotspotInfo.hsname, hotspotInfo.isactive);
    });

}

// remove a hotspot from the list by name
infinityrt_hotspotslist.prototype.removeHotspotByName = function (hsName) {
    let targetIndex = undefined;
    for (let i = 0; i < this.hslist.length; i++) {
        if (this.hslist[i].hsname === hsName) {
            targetIndex = i;
        }
    }

    if (targetIndex === undefined) {
        console.log("No hotspot named " + hsName + " from the list. Nothing has removed.");
        return;
    }

    //if the hotspot is active or is shown, hide it before removing it
    if (this.hslist[targetIndex].isactive || this.hslist[targetIndex].isShown) {
        this.hslist[targetIndex].hide();
    }
    this.hslist.splice(targetIndex, 1);
    this.hsAmount--;
}

// handle and manage all hotspots from the list in each frame
// this method will be called by frameUpdate() in gl-script.js
infinityrt_hotspotslist.prototype.handleHotspots = function (scene) {
    for (let i = 0; i < this.hslist.length; i++) {
        let hotspot = this.hslist[i];

        if (hotspot.isactive) {
            
            let hotspotOpacity = hotspot.getHotspotOpacity(scene);
            // console.log("hotspotOpacity: ", hotspotOpacity);
            // if (hotspotOpacity > 0) {
            if (hotspotOpacity > 0 || true) {
                if (hotspot.hstype === "html") {
                    // some optimization here, if current camera position equal previous camera position, do nothing
                    // otherwise, set the HTML position and the opacity of the hotspot if the camera move
                    hotspot.currentCamMatrix = scene.matView;
                    if (hotspot.previousCamMatrix != hotspot.currentCamMatrix) {
                        hotspot.setHotspotOriginInHTML(scene); // change the left and top in css to make the hotspot looks like it always fixed at a certain position
                        hotspot.previousCamMatrix = hotspot.currentCamMatrix;
                        var hotspotDiv = hotspot.htmlelement.id;
                        var hotspotDot = document.querySelector('#'+hotspotDiv+' .hotspots')
                        if(hotspotDot != null) hotspotDot.style.opacity = ((hotspotOpacity < 1 && hotspotOpacity < 0.5) ? hotspotOpacity : 1);                    
                        let allHotspots = document.querySelectorAll('.hotspots');
                        allHotspots.forEach(hotspot =>{
                            let isOpacityZero = window.getComputedStyle(hotspot).opacity;
                            if(isOpacityZero === '0' || mdown){
                                hotspot.style.pointerEvents = 'none'
                            }else if(!mdown){
                                hotspot.style.pointerEvents = 'all'
                            }
                        })

                    }

                    if (!hotspot.isShown) {
                        hotspot.show();
                    }
                }//if hstype is html end
                else if (hotspot.hstype === "canvas") {
                    hotspot.draw();
                    hotspot.currentCamMatrix = scene.matView;
                    if (hotspot.previousCamMatrix != hotspot.currentCamMatrix) {
                    }
                    if (!hotspot.isShown) {
                        hotspot.show();
                    }
                }//if hstype is canvas end

            }//if hotspot is not opaque end
            else {
                console.log("check ")
                if (hotspot.isShown) {
                    hotspot.hide();
                }
            }//if hotspot is opaque end

        }//if hotspot is active end 
        else {
            if (hotspot.isShown) {
                hotspot.hide();
            }
        }//if hotspot is not active end
    }//for
}

// set and register the hsOnClick of the hotspot object from the list
infinityrt_hotspotslist.prototype.setAndRegisterClickEvent = function (array) {
    if (array.length === undefined) {
        console.log("set the hotspots hsOnClick by input an array of object: e.g. [{hsname: name, hsOnClick: 'funcName'}]")
        return;
    }

    for (let i = 0; i < array.length; i++) {
        if (window[array[i].hsOnClick] === undefined || window[array[i].hsOnClick] === null) {
            continue;
        }
        for (let j = 0; j < this.hslist.length; j++) {
            if (this.hslist[j].hsname === array[i].hsname) {
                this.hslist[j].htmlelement.removeEventListener('click', this.hslist[j].hsOnClick);
                this.hslist[j].hsOnClick = window[array[i].hsOnClick];
                this.hslist[j].registerClickEvent();
            }
        }
    }

}

// set isactive of the hotspot object from the list
infinityrt_hotspotslist.prototype.setHotspotsActive = function (array) {
    if (array.length === undefined) {
        console.log("set the hotspots active by input an array of object: e.g. [{hsname: name, isactive: true}]")
        return;
    }

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < this.hslist.length; j++) {
            if (this.hslist[j].hsname === array[i].hsname) {
                this.hslist[j].isactive = array[i].isactive;
            }
        }
    }
}
// set isactive of the single hotspot 
infinityrt_hotspotslist.prototype.setSingleHotspotsActive = function (hsname, isactive) {
        for (let j = 0; j < this.hslist.length; j++) {
            if (this.hslist[j].hsname === hsname) {
                this.hslist[j].isactive = isactive;
            }
        }
}

// set the draw method of the hotspot object from the list
infinityrt_hotspotslist.prototype.setDraw = function (array) {
    if (array.length === undefined) {
        console.log("set the hotspots draw method by input an array of object: e.g. [{hsname: name, hsdraw: 'funcName'}]")
        return;
    }

    for (let i = 0; i < array.length; i++) {
        if (window[array[i].hsdraw] === undefined || window[array[i].hsdraw] === null) {
            continue;
        }
        for (let j = 0; j < this.hslist.length; j++) {
            if (this.hslist[j].hsname === array[i].hsname) {
                this.hslist[j].hsdraw = window[array[i].hsdraw];
            }
        }
    }
}

// set the drawParamsObj of the hotspot object from the list
infinityrt_hotspotslist.prototype.setDrawParamsObj = function (array) {
    if (array.length === undefined) {
        console.log("set the hotspots drawParamsObj by input an array of object: e.g. [{hsname: name, drawParamsObj: obj}]")
        return;
    }

    for (let i = 0; i < array.length; i++) {
        if (array[i].drawParamsObj === null || array[i].drawParamsObj === undefined) {
            continue;
        }
        for (let j = 0; j < this.hslist.length; j++) {
            if (this.hslist[j].hsname === array[i].hsname) {
                this.hslist[j].drawParamsObj = array[i].drawParamsObj;
            }
        }
    }
}

// get a hotspot by the hotspot name
infinityrt_hotspotslist.prototype.getHotspotByName = function (hsName) {
    let targethotspot = null;
    for (let i = 0; i < this.hslist.length; i++) {
        if (this.hslist[i].hsname === hsName) {
            targethotspot = this.hslist[i];
        }
    }

    return targethotspot;
}

////////////////////////////////////////////// Hotspot /////////////////////////////////////////////////

// create a new hotspot object
var infinityrt_hotspot = function (hotspotObj) {
    this.hsname = hotspotObj.hsname;
    this.hsgroup = hotspotObj.hsgroup;
    this.hstype = hotspotObj.hstype;
    this.isactive = false;
    this.isShown = false;
    this.htmlclass = hotspotObj.htmlclass;
    this.htmlid = hotspotObj.htmlid;
    this.htmlelement = null;
    this.nameOf3dObj = hotspotObj.nameOf3dObj;
    this.xOffset = hotspotObj.xOffset;
    this.yOffset = hotspotObj.yOffset;
    this.minFadeAngleDeg = hotspotObj.minFadeAngleDeg;
    this.maxFadeAngleDeg = hotspotObj.maxFadeAngleDeg;
    this.previousCamMatrix = null;
    this.currentCamMatrix = null;
    this.hsdraw = (hotspotObj.hsdraw !== null &&
        hotspotObj.hsdraw !== undefined &&
        window[hotspotObj.hsdraw] !== undefined) ? window[hotspotObj.hsdraw] : null;
    this.drawParamsObj = (hotspotObj.drawParamsObj !== null &&
        hotspotObj.drawParamsObj !== undefined) ? hotspotObj.drawParamsObj : null;
};

// change the left and top in css to make the hotspot looks like it always fixed at a certain position
infinityrt_hotspot.prototype.setHotspotOriginInHTML = function (scene) {
    let nameOf3dObj = this.nameOf3dObj;
    let objLocation = scene.getObjectLocation(nameOf3dObj, true)
    if (objLocation === null || objLocation === undefined) {
        return;
    }
    let pos2D = scene.projectPoint(objLocation);
    if (pos2D === null || pos2D === undefined) {
        console.log("pos2D is null/ undefined, geometry is not completed");
        return;
    }

    let leftPosPoint = (pos2D[0] * 50) + this.xOffset;
    let topPosPoint = -((pos2D[1] * 50) - this.yOffset);

    this.htmlelement.style.left = leftPosPoint + '%';
    this.htmlelement.style.top = topPosPoint + '%';

    if(mdown) {this.htmlelement.style.pointerEvents = 'none';}
    else{
      this.htmlelement.style.pointerEvents = 'all';
    }
}

// get the hotspot opacity value
infinityrt_hotspot.prototype.getHotspotOpacity = function (scene) {
    let viewCameraZV = [scene.matView[8], scene.matView[9], scene.matView[10]];
    let norm3Dpoint = scene.getObjectNormal(this.nameOf3dObj);
    if (norm3Dpoint === null || norm3Dpoint === undefined) {
        return -1;
    }
    let hotspotAngleDeg = (Math.acos(infinityrt_dp(norm3Dpoint, viewCameraZV)) * 180.0 / Math.PI);
    if (hotspotAngleDeg < this.minFadeAngleDeg) return 1.0;
    else if (hotspotAngleDeg >= this.maxFadeAngleDeg) return 0.0;

    return 1.0 - ((hotspotAngleDeg - this.minFadeAngleDeg) / (this.maxFadeAngleDeg - this.minFadeAngleDeg));
}

// add the click event listener to the hotspot html element
infinityrt_hotspot.prototype.registerClickEvent = function () {
    if (this.hsOnClick === undefined || this.hsOnClick === null) {
        return;
    }
    this.htmlelement.addEventListener('click', this.hsOnClick);
};

infinityrt_hotspot.prototype.show = function () {
    this.isShown = true;
};

infinityrt_hotspot.prototype.hide = function () {
    this.htmlelement.style.display = 'none';
    this.isShown = false;
};

infinityrt_hotspot.prototype.draw = function () {
    if (this.drawParamsObj === null || this.drawParamsObj === undefined) {
        console.log("There is no parameters for the draw method!");
        return;
    }
    if (this.hsdraw === null || this.hsdraw === undefined) {
        console.log("There is no draw method for hotspot " + this.hsname + "!");
        return;
    }

    this.hsdraw(this);
}

infinityrt_hotspot.prototype.setHotspotGroup = function (hsGroup) {
    this.hsgroup = hsGroup;
};

infinityrt_hotspot.prototype.setHTMLClass = function (htmlclass) {
    this.htmlclass = htmlclass;
}

infinityrt_hotspot.prototype.setActive = function (isActive) {
    this.isactive = isActive;
}

infinityrt_hotspot.prototype.setHtmlID = function (htmlID) {
    this.htmlid = htmlID;
    this.htmlelement = document.getElementById(this.htmlid);
}

infinityrt_hotspot.prototype.setNameOf3dObj = function (nameOf3dObj) {
    this.nameOf3dObj = nameOf3dObj;
}

infinityrt_hotspot.prototype.setOnClick = function (hsOnClick) {
    this.hsOnClick = hsOnClick;
}

infinityrt_hotspot.prototype.setDraw = function (hsdraw) {
    this.hsdraw = hsdraw;
}

infinityrt_hotspot.prototype.setDrawParams = function (drawParamsObj) {
    this.drawParamsObj = drawParamsObj;
}