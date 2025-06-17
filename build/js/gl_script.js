var animationLoading,_scenePollInterval,timeStart,loaderbarWidth = 0;
var updateEnabled = true;
var canvas = null;
var intervalClearID;
var nozzleImg = null;
var iMacZoom = null;
var scene = null;
var requireCalloutBoxTime;
var hotspotsList = null;
var clearAnimHotspot;
window.getcurrentwidth = window.innerWidth;
var hasCalloutText = false;
var popupTimeoutRef;
var isMac = (navigator.platform.toUpperCase().indexOf('MAC') >= 0) ||
   (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15") ||
   (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.6,2 Safari/605.1.15")
window.mob = (navigator.userAgent.indexOf("iPhone") != -1) || ((navigator.userAgent.indexOf("Android") != -1) || (navigator.userAgent.indexOf("Mobile") != -1)) || (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15");

window.mobForDesktop = (navigator.userAgent.indexOf("iPhone") != -1) || ((navigator.userAgent.indexOf("Android") != -1) || (navigator.userAgent.indexOf("Mobile") != -1)) || (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15");

window.isipad = navigator.userAgent.match(/Mac/) && navigator.maxTouchPoints && navigator.maxTouchPoints > 2 && (navigator.userAgent.indexOf("iPhone") == -1);

// var iOSAgent = window.navigator.userAgent.match(/iPhone|iPod|iPad/);
window.navLimits = {};
window.selectedButton = "";
window.checkedButton = "";
window.selectedButtonType = "";
window.selectedSequence = "Reset";
let drawHotspotCircle = false;
let currentMenuActiveId;
var gpTime;
var config = {
   name: "",
   resetSequence: "Reset",
};
var imageElement;

window.selectedConfig = {
   currentProductClick: "",
   currentFeatureSubMenuChecked: "",
   currentFeatureSubmenuTwoChecked: "",
};

let preActiveFeatureSubMenuIdOne;
let preActiveFeatureSubMenuIdTwo;
let ProjectTitle;
// console.log(ProjectTitle)
var mob = (navigator.userAgent.indexOf("iPhone") != -1) || ((navigator.userAgent.indexOf("Android") != -1) || (navigator.userAgent.indexOf("Mobile") != -1)) || (navigator.userAgent.indexOf('iPod') != -1) || (navigator.userAgent.indexOf('iPad') != -1) || (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15");

var mob2 = (navigator.userAgent.indexOf("iPhone") != -1) || ((navigator.userAgent.indexOf("Android") != -1) || (navigator.userAgent.indexOf("Mobile") != -1)) || (navigator.userAgent.indexOf('iPod') != -1) || (navigator.userAgent.indexOf('iPad') != -1) || (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15");

var productType = "";
var openCloseOnOff = false;
var backliteOnOff = false;
function InfinityRTStart(fnAllGeometryComplete) {
   if (window.mob || window.isipad) {
      var urlDataPath = "./model_gl_mob/";
   } else {
      var urlDataPath = "./model_gl/";
   }
   hotspotsList = new infinityrt_hotspotslist("hotspotsList");

   timeStart = new Date().getTime();
   touch = new Vector3();
   touches = [new Vector3(),new Vector3(),new Vector3()];
   prevTouches = [new Vector3(),new Vector3(),new Vector3()];
   $("#loader").css("display","block");
   $("#infinityrt-canvas").css("display","none");
   $("#calloutcanvas").css("display","none");
   var mainLoad = document.getElementById("mainload");
   document.getElementById("popupContainer").style.display = "none";

   setTimeout(() => {
      document.getElementById("mainload").style.visibility = "visible";
      document.getElementById("mainload").style.opacity = "1";
      document.getElementById("footerControlDesk").style.display = "block";
   },1000);
   animationLoading = setInterval(function () {
      loaderbarWidth++;
      if (loaderbarWidth > 50) loaderbarWidth = 50;
      $("#loaderbar",window.document).css("width",loaderbarWidth + "px");
   },100);
   try {
      canvas = document.getElementById("infinityrt-canvas");
      calloutcanvas = document.getElementById("calloutcanvas");
      ui = document.getElementById("root");
      if (typeof canvas != "undefined") {
         var gl = infinityrt_getwebglcontext(canvas,{
            xrCompatible: true,
            antialias: true,
            depth: true,
         });
         if (!gl) {
            // alert("***Could not initialise WebGL canvas");
            if (document.getElementById("sirtErrorContainer") != null) {
               document.getElementById("sirtErrorContainer").style.display = "flex";
            }
            return;
         } else {
            if (fnAllGeometryComplete == undefined)
               fnAllGeometryComplete = AllGeometryComplete;
            var url = new URL(window.location.href);
            scene = new infinityrt_scene(
               { rtgl: gl,useDraco: false },
               urlDataPath,
               canvas.width,
               canvas.height,
               undefined,
               undefined,
               undefined,
               function () { },
               fnAllGeometryComplete
            );
            skinLoad();
            scene._nDoFApertureMode = 1;
            scene._nDoFApplyToNear = 0;

            scene._nav = new infinityrt_navigation(
               scene,
               canvas.width,
               canvas.height
            );
            scene._jitRadius = 2;

            if (document.getElementById("mainload") != null) {
               document.getElementById("mainload").style.display = "block";
            }
            if(mob){
               scene.gotoPosInTime(0.453800, 0.000046, 1.337677, 27.456755, 333.197235,0,undefined,undefined,undefined);
            } else {
               scene.gotoPosInTime(0.453803, 0.000020, -1.847099, 20.903442, 257.377136,0,undefined,undefined,undefined);
            }

            


            resizeCanvasOnload();
            scene.start();
            _scenePollInterval = setInterval("isInfinityRTReady()",200);
            addMouseListeners(canvas);

            if (!window.mob && !isMac) {
               addMouseListeners(ui);
            }
            let calloutboxWrapper = document.getElementById('calloutbox_wrapper');
            addMouseListeners(calloutboxWrapper);
            addMouseListeners(calloutcanvas);
            window.addEventListener("keypress",keyPress,false);
         }
      }
   } catch (e) { }
   if (scene != null) {
      window.requestAnimationFrame(frameUpdate);
      $(this).bind("contextmenu",onRightClick); //prevents a right click
      document.body.oncontextmenu = onRightClick;
      if (typeof onInit != "undefined") onInit();
   }
}
function exploreFun() {
    //tabIndex functionality related code
    const container = document.querySelector(".accordionContainer");
    const onScreenControls = document.querySelector('#onScreenControls');
    const howToUseMenu = document.querySelector("#howToUseMenu");
    if (container) {
      const elementsWithTabindex = container.querySelectorAll("div[tabindex]");
      elementsWithTabindex.forEach((element) => {
        element.setAttribute("tabindex", "1");
      });
    }
    if(onScreenControls) {
        onScreenControls.setAttribute('tabindex', '1');
    }
    if (howToUseMenu) {
      howToUseMenu.setAttribute("tabindex", "1");
    } 
    if (document.getElementById("onScreenControlContainer")) {
      document.getElementById("onScreenControlContainer").style.display = "block";
    }
    if (document.getElementById("footerControlDesk")) {
      document.getElementById("footerControlDesk").style.display = "block";
    }
    if (document.getElementById("howTousePopupDesk")) {
      document.getElementById("howTousePopupDesk").style.display = "block";
    }


   if (document.getElementById("selectProductBtn")) {
      document
         .getElementById("selectProductBtn")
         .removeAttribute("aria-expanded");
   }
   if (document.getElementById("colorBtn")) {
      document.getElementById("colorBtn").removeAttribute("aria-expanded");
   }
   if (document.getElementById("positionBtn")) {
      document.getElementById("positionBtn").removeAttribute("aria-expanded");
   }
   if (document.getElementById("productViewBtn")) {
      document.getElementById("productViewBtn").removeAttribute("aria-expanded");
   }
   if (document.getElementById("feature")) {
      document.getElementById("feature").removeAttribute("aria-expanded");
   }
   /* Fix for Screen reader end */
   if (document.getElementById("exploreButtton")) {
      document.getElementById("exploreButtton").style.display = "none";
   }

   // if (document.getElementById('mainHeadingContainer')) {
   //    document.getElementById('mainHeadingContainer').style.display = 'block';
   // }
   if (document.getElementById("root")) {
      document.getElementById("root").style.zIndex = "2";
      document.getElementById("root").style.opacity = "1";
      document.getElementById("root").setAttribute("aria-hidden", "false");
   }

   if (document.getElementById("sliderRange")) {
      document.getElementById("sliderRange").value =
         window.scene._nav.getZoomFactor();
   }
   if (document.getElementById("mainload")) {
      document.getElementById("mainload").style.opacity = "0";
      document.getElementById("mainload").style.visibility = "hidden";
      document.getElementById("mainload").style.transition = ".5s ease-out";
   }

   if (document.getElementById("loader")) {
      document.getElementById("loader").style.display = "none";
   }
   if (document.getElementById("loading")) {
      document.getElementById("loading").style.display = "none";
   }
   if (document.getElementById("LeftMenuWrapper")) {
      window.document
         .getElementById("LeftMenuWrapper")
         .setAttribute("aria-hidden","false");
   }
   if (document.getElementById("loaders")) {
      document.getElementById("loaders").style.display = "none";
   }
   if (document.getElementById("onScreenControlContainer")) {
      document.getElementById("onScreenControlContainer").style.display = "block";
   }
   if (document.getElementById("infinityrt-canvas")) {
      document.getElementById("infinityrt-canvas").style.opacity = "1";
   }
   if (document.getElementById("calloutcanvas")) {
      document.getElementById("calloutcanvas").style.opacity = "1";
   }

   // if (document.getElementById("mainHeadingContainer")) {

   //    document.getElementById("mainHeadingContainer").style.opacity = "1";
   // }

   document.getElementById("popupContainer").style.display = "block";
}

function onRightClick(event) {
   return false;
}
var timeStart;
function isInfinityRTReady() {
   document.getElementById("exploreButtton").disabled = true;
   LangName = getLangUrl();
   window.getData(LangName)
// console.log(" glscript - ✅", LangName)

   if (scene == null) return;
   scene.start();
   // timeStart = new Date().getTime();

   outstandingJobs = scene.getOutstandingJobs();
   if (outstandingJobs <= 0 && scene._prepared) {
      onInfinityRTReady();
      clearInterval(_scenePollInterval);
   } else if (scene._projectparsed) {
      clearInterval(animationLoading);
      updateProgressBar();
   }
}
function iOSversion() {
   var iosVersion = navigator.appVersion;
   iosVersion = iosVersion.split(" ");
   var isChromeOniOS154 = iosVersion.indexOf("15_4") > -1;
   return isChromeOniOS154;
}
function updateProgressBar() {
   if (scene == null) return;
   totalJobs = scene.getTotalJobs();
   outstandingJobs = scene.getOutstandingJobs();
   var perc = 100 - Math.round((outstandingJobs / totalJobs) * 100);
   var newwidth = perc;
   $("#loaderbar",window.document).css("width",newwidth + "%");
}

window.addEventListener("orientationchange",(event) => {
   setTimeout(() => {
      resizeCanvas();
   },1000);
});
window.LangName;
// var time = new Date().getTime() - timeStart;

const websiteURL = () => {
   let url = window.location.origin;
};
const handleNavigation = () => {
   if (window.mob || window.isipad) {
      scene._nav._navRotationSpeed = 0.0023;
      window.scene._nav._navPanSpeed = 0.002;
      window.scene._nav._navDollySpeed = 0.0006;
      // scene._nav.SetNavLimits(window.navLimits);
   } else {
      scene._nav._navRotationSpeed = 0.001;
      window.scene._nav._navPanSpeed = 0.005;
      window.scene._nav._navDollySpeed = 0.00015;
      // scene._nav.SetNavLimits(window.navLimits);
   }
   // navLimits.rotMinLimitConst = 0.5;
   // navLimits.rotLimitConst = 0.5;
   // scene._nav.SetNavLimits(navLimits);
   window.updateSlider();
};
function getHotspotDetails(name) {
   return index = hotspotsList.hslist.findIndex(element => element.hsname == name);
 
 }
 
 function updatePopupPosition(name, x, y) {
   var popup = getHotspotDetails(name);
   hotspotsList.hslist[popup].xOffset = x;
   hotspotsList.hslist[popup].yOffset = y;
 }
function onInfinityRTReady() {
   gpTime = true;

   // if (window.mob) {
   //    scene._bDoF = false;
   // } else {
   scene._bDoF = false;
   if (scene.enableFenceSync) scene.enableFenceSync(true); // Enable fenceSync if available
   // }
   imageElement = document.createElement("img");

   if (
      navigator.userAgent.indexOf("iPhone") != -1 ||
      navigator.userAgent.indexOf("iPad") != -1 ||
      navigator.userAgent.indexOf("iPod") != -1 ||
      navigator.userAgent ==
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15" ||
      window.detectIpadDevice() ||
      (navigator.userAgent.match(/Mac/) &&
         navigator.maxTouchPoints &&
         navigator.maxTouchPoints > 2 &&
         navigator.userAgent.indexOf("iPhone") == -1)
   ) {
      document.getElementById("container").style.bottom = "";
   } else {
      // document.getElementById('container').style.bottom = ' 95vh';
   }
   if (
      /Android|webOS|iPhone|BlackBerry/i.test(navigator.userAgent) ||
      (window.isipad && window.innerHeight > window.innerWidth)
   ) {
      $("#loading",window.document).css("display","none");
      $("#loading").css("display","none");
      $(".desktop").css("z-index","-1");
      $("#root").css("opacity","1");
      document.getElementById("infinityrt-canvas").style.opacity = "1";
      document.getElementById("calloutcanvas").style.opacity = "1";
      document.getElementById("mainload").style.visibility = "hidden";
      document.getElementById("popupContainer").style.display = "none";
      $("#root",window.document).css("display","block");
      // document.getElementById("mainHeadingContainer").style.display = "block";
   }

   //This code is added for samsung browser issue in mobile
   if (window.mob || (window.isipad && window.innerWidth < window.innerHeight)) {
      document.getElementById("footerControlDesk").style.display = "none";
      if (document.querySelector("#infinityrt-instructions img")) document.querySelector("#infinityrt-instructions img").src = "./images/ar_instructions.gif";
      if (document.getElementById("root")){
         document.getElementById("root").setAttribute("aria-hidden", "false");
      }
      if (document.querySelector(".subMenu")){
         document.querySelector(".subMenu").setAttribute("aria-hidden", "false");
      }
   } else {
      setTimeout(() => {
         document.getElementById("footerControlDesk").style.display = "block";
      },500);
   }

   // document.getElementById("mainHeadingContainer").style.display = "block";
   //    document.getElementById("mainHeadingContainer").style.opacity = "0";

   document.getElementById("loader").style.opacity = "0";

   $("#loaderbar",window.document).css("width","0px");
   $("#infinityrt-canvas",window.document).css("display","block");
   $("#calloutcanvas",window.document).css("display","block");
   document.getElementById("exploreButtton").disabled = false;
   document.getElementById("exploreButtton").style.backgroundColor = "#0076CE";
   $("#btnBackground",window.document).css("display","block");       
        document.getElementById('calloutbox_wrapper').style.display = 'block';   

   if (
      $("#btnXR").css("display") == "none" ||
      $("#btnXR-iphone").css("display") == "none"
   ) {
      var accordionContent = document.querySelectorAll(".accordionContent");
      // for (var i = 0; i <= accordionContent.length - 1; i++) {
      //    accordionContent[i].style.top = '123px';
      // }
   } else {
      var accordionContent = document.querySelectorAll(".accordionContent");
      // for (var i = 0; i <= accordionContent.length - 1; i++) {
      //    accordionContent[i].style.top = '160px';
      // }
   }

   var time = (new Date().getTime() - timeStart);
   console.log('End time: ', (time));
   if (time < 60000) {
      RT_RecordTiming("Load", time, window.ProjectTitle);
   }
   hotspotsList.addHotspotsFromDOM("tempHotspot");

   checkForXR({
      startAR: function () {
         arView = true;
         reverseAllAnimForWebXR();
      },
      endAR: function () {
         resizeCanvas();
         arView = false;
         var currentSequence = window.selectedSequence;
         window.scene.applySequence(window[currentSequence]);
      }
   }, undefined, undefined, undefined, undefined, function () {
      if (document.getElementById("arnotsupport") != null) document.getElementById("arnotsupport").style.display = 'flex';
   });

   setTimeout(() => {
      if (document.getElementById(window.preActiveFeatureSubMenuIdOne)) {
         document
            .getElementById(window.preActiveFeatureSubMenuIdOne)
            .classList.add("featureModeActive");
      }
      if (document.getElementById(window.preActiveFeatureSubMenuIdTwo)) {
         document
            .getElementById(window.preActiveFeatureSubMenuIdTwo)
            .classList.add("fprActive");
      }
   },500);

   scene.setAnimUseFrames(true);
   resizeCanvas();
   zoonOutCamStatus = false;
   window.animationStatus = 'on';
   if (window.mob) {
      window.mob = true;
      window.scene.applySequence(window[config.resetSequence]);
   } else {
      window.mob = false;
      window.scene.applySequence(window[config.resetSequence]);
   }
   var isiOS154 = iOSversion();
   if (isiOS154) {
      document.getElementById("btnXR-iphone").style.display = "none";
      var accordionContent = document.querySelectorAll(".accordionContent");
      // for (var i = 0; i <= accordionContent.length - 1; i++) {
      //    accordionContent[i].style.top = '123px';
      // }
   }
   handleNavigation();
}
function addMouseListeners(canvas) {
   canvas.addEventListener("mousemove",mouseMove,false);
   canvas.addEventListener("mousedown",mouseDown,false);
   canvas.addEventListener("mouseup",mouseUp,false);
   canvas.addEventListener("wheel",mouseWheel,false);
   canvas.addEventListener("DOMMouseScroll",mouseWheel,false);
   canvas.addEventListener("touchstart",touchStart,false);
   canvas.addEventListener("touchmove",touchMove,false);
   canvas.addEventListener("touchend",touchEnd,false);
   canvas.addEventListener("mouseout",mouseOut);
}

var sceneViewMatrix;
var copyVideo = false;
var playVideo = false;

function frameUpdate() {
   if (btnXR && btnXR.session && btnXR.session.isImmersive)
      return;
   //setTimeout(function () {
   //    window.requestAnimationFrame(frameUpdate);
   //}, scene.backoff);
   if (scene._refineCount < 64) frameUpdateForScene(scene);
   else {
       setTimeout(function () {
           window.requestAnimationFrame(frameUpdate);
       }, 5);
   }
   
}

function frameUpdateForScene(scene) {
   var bGotoPosUpdate = scene._nav._navGotoPosActive;
   scene.setViewMatrix(scene._nav.NavCreateViewMatrix(scene._initialNavMatrix));
   scene.setModelMatrix(scene._nav.NavCreateModelMatrix(scene._initialNavMatrix));
   var drawn = scene.draw();
   if (playVideo) {
      if (copyVideo) {

         var tex = window.scene._Texture_ref["DE_2064_ScreenFill.jpg"];
         //  console.log(tex)
         //   console.log(tex.tex_id)
         var texture = window.scene._Textures[tex.tex_id];
         //  console.log(texture)
         if (texture != null) {
            var gl = window.scene.gl;
            gl.bindTexture(gl.TEXTURE_2D,texture);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
            gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,videoHolder);
            //				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA,
            //					gl.RGBA, gl.UNSIGNED_BYTE, video);
         }
         window.scene.clearRefine();
      }
   }

   if (bGotoPosUpdate)
       scene.clearRefine();
   if (scene.isFenceSyncEnabled && scene.isFenceSyncEnabled())
       setTimeout(function () {
           scene.callbackOnSync(frameUpdate);
       }, 0);
   else
       setTimeout(function () {
           window.requestAnimationFrame(frameUpdate);
       }, scene.backoff);
       if (calloutObj != null && drawHotspotCircle)hotspotDrawonCanvas(calloutObj,1);
       if (calloutObj != null && hasCalloutText) if (!window.isClear) drawCallout();
         if (scene._prepared) {
      if (hotspotsList !== null && hotspotsList.hslist.length > 0) {
         // console.log("hotspot list is not empty");
         hotspotsList.handleHotspots(scene);
      }
   }
}

if (!navigator.userAgent.match(/Android/)) {
   window.addEventListener("resize",resizeCanvas,false);
}
var nozzleImg = document.getElementById("playVideos");

window.windowWidth = window.innerWidth;

//This function is to set get3DCanvasSize in initial state so we don't get Selfcheck warning.

function resizeCanvasOnload() {
   var size = scene.get3DCanvasSize(
      "infinityrt-canvas",
      window.innerWidth,
      window.innerHeight
   );
   if (canvas != null) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (scene != null) {
         scene._nav.canvasResize(canvas.width,canvas.height);
         scene.resize(canvas.width,canvas.height);
      }
   }
}

function resizeCanvas() {
   let calloutboxWrapper = document.getElementById('calloutbox_wrapper');
   let calloutboxWrapperLeft = 0;
   var size = scene.get3DCanvasSize(
      "infinityrt-canvas",
      window.innerWidth,
      window.innerHeight
   );
   var dpr = window.devicePixelRatio;
   var dprccs = 1.0 / dpr;

   if (isMac) {
      const popup = document.querySelectorAll(".popup");
      popup.forEach((element) => (element.style.transform = "scale(0.8)"));

      // const menu = document.querySelectorAll(".menu ");
      // menu.forEach((element) => (element.style.outline = "none"));
   }

   if (canvas != null) {
      var currentActiv = document.getElementById(
         window.selectedConfig.currentProductClick
      );
      if (currentActiv) {
         currentActiv.classList.add("active");
      }
      var currentProductTypeActive = document.getElementById(
         `menu_id_${window.productName}`
      );
      if (currentProductTypeActive) {
         currentProductTypeActive.classList.add("productModeactive");
      }

      if (window.innerWidth > 935) {
         window.checkWindowSize();
         window.mob = false;
      }
      if (window.mob && !window.isipad) {
         document.getElementById("footerControls").style.zIndex = "0";
         document.getElementById("footerControls").style.opacity = "0";
         var reslimit = { w: 1920,h: 1080 };
         if (scene && scene._glVersionNum > 1) reslimit = { w: 3840,h: 2160 };
         var w = window.innerWidth * dpr; //canvas.parentElement.offsetWidth * dpr;
         var h = window.innerHeight * dpr; //canvas.parentElement.offsetHeight * dpr;

         if (window.innerHeight < window.innerWidth) {
            // document.getElementById('root').style.zIndex = '-1';
            document.getElementById("onScreenControlContainer").style.opacity = "0";
            // document.getElementById("root").style.opacity = "0";
            if (w > reslimit.w || h > reslimit.h) {
               var scale = Math.min(reslimit.w / w,reslimit.h / h);
               w *= scale;
               h *= scale;
               dprccs /= scale;
            }

            calloutcanvas.width = canvas.width = w;
            calloutcanvas.height = canvas.height = h;
         } else {
            document.getElementById("root").style.zIndex = "2";
            document.getElementById("infinityrt-canvas").style.opacity = "1";
            document.getElementById("calloutcanvas").style.opacity = "1";
            document.getElementById("root").style.opacity = "1";
            document.getElementById("mainload").style.visibility = "hidden";
            document.getElementById("mainload").style.opacity = "0";

            let currentActiveMenu = document.getElementById(
               window.currentMenuActiveId
            );
            if (currentActiveMenu) {
               currentActiveMenu.classList.add("active");
            }

            // console.log(window.selectedConfig)

            if (
               document.getElementById(
                  window.selectedConfig.currentFeatureSubMenuChecked
               )
            ) {
               document
                  .getElementById(window.selectedConfig.currentFeatureSubMenuChecked)
                  .classList.add("featureModeActive");
            }

            if (
               document.getElementById(
                  window.selectedConfig.currentFeatureSubmenuTwoChecked
               )
            ) {
               document
                  .getElementById(
                     window.selectedConfig.currentFeatureSubmenuTwoChecked
                  )
                  .classList.add("fprActive");
            }

            h = window.innerHeight * 0.55 * dpr; //canvas.parentElement.offsetHeight * dpr;
            if (w > reslimit.w || h > reslimit.h) {
               var scale = Math.min(reslimit.w / w,reslimit.h / h);
               w *= scale;
               h *= scale;
               dprccs /= scale;
            }
            canvas.width = w;
            canvas.height = h;
            calloutcanvas.width = canvas.width;
            calloutcanvas.height = canvas.height;
            document.getElementById("root").style.height =
               window.innerHeight * 0.5 + "px";
         }

         if (scene != null) {
            scene._nav.canvasResize(canvas.width,canvas.height);
            scene.resize(canvas.width,canvas.height);
            scene._nav.canvasResize(calloutcanvas.width,calloutcanvas.height);
            scene.resize(calloutcanvas.width,calloutcanvas.height);
         }
         document.getElementById("popupContainer").style.display = "none";
      } else if (isipad) {
         var reslimit = { w: 1920,h: 1080 };
         if (scene && scene._glVersionNum > 1) reslimit = { w: 3840,h: 2160 };
         var w = window.innerWidth * dpr; //canvas.parentElement.offsetWidth * dpr;
         var h = window.innerHeight * dpr; //canvas.parentElement.offsetHeight * dpr;

         if (window.innerHeight < window.innerWidth) {
            document.getElementById("footerControlDesk").style.display = "block";
            var size2 = scene.get3DCanvasSize(
               "ports_popup1,#ports_popup2,#ports_popup3,#ports_popup4,#ports_popup5,#ports_popup6,ports_popup7,#ports_popup8",
               window.innerWidth,
               window.innerHeight
            );
            var allPopup = document.querySelector(".popup.active");

            if (allPopup != null) {
               document.getElementById("popupContainer").style.display = "block";
            }

            var allPopupImage = document.querySelector(".popupImage.active");

            if (allPopupImage != null) {
               document.getElementById("popupImageContainer").style.display = "block";
            }
            document.getElementById("onScreenControlContainer").style.display =
               "block";
            if (document.getElementById("footerControls")) {
               document.getElementById("footerControls").style.zIndex = "1";
               document.getElementById("footerControls").style.opacity = "1";
            }

            setTimeout(() => {
               document.getElementById("popupContainer").style.display = "block";
               document.getElementById("popupImageContainer").style.display = "block";

            },500);

            let currentActiveMenu = document.getElementById(
               window.currentMenuActiveId
            );
            if (currentActiveMenu) {
               currentActiveMenu.classList.remove("active");
            }

            if (
               document.getElementById(
                  window.selectedConfig.currentFeatureSubMenuChecked
               )
            ) {
               document
                  .getElementById(window.selectedConfig.currentFeatureSubMenuChecked)
                  .classList.add("featureModeActive");
            }

            if (
               document.getElementById(
                  window.selectedConfig.currentFeatureSubmenuTwoChecked
               )
            ) {
               document
                  .getElementById(
                     window.selectedConfig.currentFeatureSubmenuTwoChecked
                  )
                  .classList.add("fprActive");
            }
            setTimeout(() => {
               document.getElementById("popupContainer").style.display = "block";
               document.getElementById("popupImageContainer").style.display = "block";
               var menu_active = document.querySelectorAll(".menu");
               if (
                  window.selectedButton != "" &&
                  window.selectedButton != "onResetMode"
               ) {
               }
            },500);
            var accordionContent = document.querySelectorAll(".menu");
            for (var i = 0; i <= accordionContent.length - 1; i++) {
               let accordionContent1 = accordionContent[i].nextSibling.firstChild;
               if (accordionContent[i].classList.contains("active")) {
                  accordionContent[i].nextSibling.style.height =
                     accordionContent1.offsetHeight + "px";
               } else {
                  // accordionContent[i].classList.remove("active");
               }
            }

            calloutboxWrapperLeft = leftMenuWidth = window.mainMenuRef.offsetWidth;
            // calloutcanvas.width = canvas.width = size.width - leftMenuWidth;
            calloutcanvas.width = canvas.width =
               size.width - leftMenuWidth * window.devicePixelRatio;
            calloutcanvas.height = canvas.height = size.height;

            leftMenuHeight = window.mainMenuRef.offsetHeight;

            canvas.style.marginLeft = leftMenuWidth + "px";
            calloutcanvas.style.marginLeft = leftMenuWidth + "px";
            if (window.innerWidth > window.innerHeight) {
               var scalePopup =
                  window.innerWidth / window.innerHeight - window.devicePixelRatio;
               if (scalePopup < 0.5) scalePopup = 0.5;
               if (scalePopup > 1) scalePopup = 1;
            }
         } else {
            // console.log("first");
            
            let currentActiveMenu = document.getElementById(
               window.currentMenuActiveId
            );
            if (currentActiveMenu) {
               currentActiveMenu.classList.add("active");
            }
            // console.log(window.selectedConfig);
            setTimeout(() => {
               if (
                  document.getElementById(
                     window.selectedConfig.currentFeatureSubMenuChecked
                  )
               ) {
                  document
                     .getElementById(
                        window.selectedConfig.currentFeatureSubMenuChecked
                     )
                     .classList.add("featureModeActive");
               }

               if (
                  document.getElementById(
                     window.selectedConfig.currentFeatureSubmenuTwoChecked
                  )
               ) {
                  document
                     .getElementById(
                        window.selectedConfig.currentFeatureSubmenuTwoChecked
                     )
                     .classList.add("fprActive");
               }
            },100);

            document.getElementById("infinityrt-canvas").style.marginLeft = "1";
            document.getElementById("calloutcanvas").style.marginLeft = "1";
            document.getElementById("popupContainer").style.display = "none";
            document.getElementById("footerControls").style.zIndex = "0";
            document.getElementById("footerControls").style.opacity = "0";
            document.getElementById("onScreenControlContainer").style.display =
               "none";

            h = window.innerHeight * 0.55 * dpr; //canvas.parentElement.offsetHeight * dpr;
            if (w > reslimit.w || h > reslimit.h) {
               var scale = Math.min(reslimit.w / w,reslimit.h / h);
               w *= scale;
               h *= scale;
               dprccs /= scale;
            }

            canvas.style.marginLeft = "0px";
            calloutcanvas.style.marginLeft = "0px";
            calloutcanvas.width = canvas.width = w;
            calloutcanvas.height = canvas.height = h;
            document.getElementById("root").style.height =
               window.innerHeight * 0.5 + "px";

            setTimeout(() => {
               document.getElementById("infinityrt-canvas").style.opacity = "1";
               document.getElementById("calloutcanvas").style.opacity = "1";
               document.getElementById("mainload").style.visibility = "hidden";
               document.getElementById("mainload").style.opacity = "0";
            },2000);
         }

         if (scene != null) {
            scene._nav.canvasResize(canvas.width,canvas.height);
            scene.resize(canvas.width,canvas.height);
            scene._nav.canvasResize(calloutcanvas.width,calloutcanvas.height);
            scene.resize(calloutcanvas.width,calloutcanvas.height);
         }
      } else {
         window.windowWidth = window.innerWidth;
         document.getElementById("leftMenuWrapper").style.opacity = "1";
         document.getElementById("onScreenControlContainer").style.opacity = "1";

         if (!window.mob && !window.isipad && window.innerWidth < 1024) {
            $("#loading",window.document).css("display","none");
            $(".desktop").css("z-index","-1");
            $("#root").css("opacity","1");
            document.getElementById("infinityrt-canvas").style.opacity = "1";
            document.getElementById("calloutcanvas").style.opacity = "1";
            document.getElementById("mainload").style.visibility = "hidden";
            document.getElementById("popupContainer").style.display = "block";
         }
         if (!window.mob && !window.isipad && window.innerWidth < 935) {
            var reslimit = { w: 1920,h: 1080 };
            if (scene && scene._glVersionNum > 1) reslimit = { w: 3840,h: 2160 };
            var w = window.innerWidth * dpr; //canvas.parentElement.offsetWidth * dpr;
            var h = window.innerHeight * dpr; //canvas.parentElement.offsetHeight * dpr;

            var menu_active = document.querySelectorAll(".menu");

            for (var i = 0; i <= menu_active.length - 1; i++) {
               if (window.selectedButtonType !== menu_active[i].id) {
                  menu_active[i].classList.remove("active");
               }
            }

            if (
               window.selectedButtonType &&
               document.getElementById(`accordion_${window.selectedButtonType}`)
            ) {
               document
                  .getElementById(`accordion_${window.selectedButtonType}`)
                  .classList.add("active");
            }

            document.getElementById("infinityrt-canvas").style.marginLeft = "0";
            document.getElementById("calloutcanvas").style.marginLeft = "0";
            document.getElementById("root").style.zIndex = "2";
            document.getElementById("footerControls").style.zIndex = "0";
            document.getElementById("footerControls").style.opacity = "0";
            document.getElementById("container").style.bottom = "100vh";
            document.getElementById("mainload").style.visibility = "hidden";
            document.getElementById("popupContainer").style.display = "none";
            h = window.innerHeight * 0.55 * dpr; //canvas.parentElement.offsetHeight * dpr;
            if (w > reslimit.w || h > reslimit.h) {
               var scale = Math.min(reslimit.w / w,reslimit.h / h);
               w *= scale;
               h *= scale;
               dprccs /= scale;
            }

            calloutcanvas.width = canvas.width = w;
            calloutcanvas.height = canvas.height = h;
            document.getElementById("root").style.height =
               window.innerHeight * 0.5 + "px";

            if (scene != null) {
               scene._nav.canvasResize(canvas.width,canvas.height);
               scene.resize(canvas.width,canvas.height);
               scene._nav.canvasResize(calloutcanvas.width,calloutcanvas.height);
               scene.resize(calloutcanvas.width,calloutcanvas.height);
            }

            document.getElementById("popupContainer").style.display = "none";
         } else {
            calloutboxWrapperLeft = leftMenuWidth = window.mainMenuRef.offsetWidth;
            calloutcanvas.width = canvas.width = size.width - (leftMenuWidth * window.devicePixelRatio);
            calloutcanvas.height = canvas.height = size.height;

            canvas.style.marginLeft = leftMenuWidth + "px";
            calloutcanvas.style.marginLeft = leftMenuWidth + "px";
            window.mainMenuRef.classList.remove("responsive-div");
            var allPopup = document.querySelector(".popup.active");
            if (allPopup != null) {
               document.getElementById("popupContainer").style.display = "block";
            }

            var allPopupImage = document.querySelector(".popupImage.active");

            if (allPopupImage != null) {
               document.getElementById("popupImageContainer").style.display = "block";
            }

            document.getElementById("footerControls").style.zIndex = "1";
            if (document.getElementById("btnXR")) {
               document.getElementById("btnXR").style.display = "none";
            }
            document.getElementById("infinityrt-canvas").style.marginLeft = "307px";
            document.getElementById("calloutcanvas").style.marginLeft = "307px";
            var menu_active = document.querySelectorAll(".menu");

            for (var i = 0; i <= menu_active.length - 1; i++) {
               if (window.selectedButtonType !== menu_active[i].id) {
                  menu_active[i].classList.remove("active");
               }
            }

            if (
               window.selectedButtonType &&
               document.getElementById(`accordion_${window.selectedButtonType}`)
            ) {
               document
                  .getElementById(`accordion_${window.selectedButtonType}`)
                  .classList.add("active");
            }

            calloutcanvas.width = canvas.width;
            calloutcanvas.height = canvas.height;
            if (window.innerWidth > window.innerHeight) {
               var scalePopup =
                  window.innerWidth / window.innerHeight - window.devicePixelRatio;
               if (scalePopup < 0.5) scalePopup = 0.5;
               if (scalePopup > 1) scalePopup = 1;
            }
            if (scene != null) {
               scene._nav.canvasResize(canvas.width,canvas.height);
               scene.resize(canvas.width,canvas.height);
               scene._nav.canvasResize(calloutcanvas.width,calloutcanvas.height);
               scene.resize(calloutcanvas.width,calloutcanvas.height);
            }
         }
      }
   }
   $("#infinityrt-canvas,#calloutcanvas").css({
      transform: "scale(" + dprccs + ")",
      "transform-origin": "0% 0%",
      "-webkit-transform": "scale(" + dprccs + ")",
      "-webkit-transform-origin": "0% 0%",
      "-moz-transform": "scale(" + dprccs + ")",
      "-moz-transform-origin": "0% 0%",
      "-o-transform": "scale(" + dprccs + ")",
      "-o-transform-origin": "0% 0%",
      "-ms-transform": "scale(" + dprccs + ")",
      "-ms-transform-origin": "0% 0%",
   });

   calloutboxWrapper.style.width = (canvas.width*dprccs)+'px';
   calloutboxWrapper.style.height = (canvas.height*dprccs)+'px';
   calloutboxWrapper.style.marginLeft = calloutboxWrapperLeft + "px";
let bodyTag = document.getElementsByTagName("BODY")[0];
   // if(mob){
      
   //    bodyTag.classList.add('mobile');
   // } else {
   //    bodyTag.classList.remove('mobile');
   // }

   if (window.innerWidth < 935) {
      window.checkWindowSize();
      window.mob = true;
   } else if (window.innerWidth > 935) {
      window.checkWindowSize();
      window.mob = false;
   }
   window.getcurrentwidth = window.innerWidth;

}

function keyPress(ev) {
   if (ev.keyCode === 0 || ev.keyCode === 32) {
      return;
      ev.preventDefault();
      scene._nav._navDX = scene._nav._navDY = 0;
      scene._nav._navMX = scene._nav._navMY = 0;
      scene._nav._navXAng = scene._nav._navYAng = 0;
      scene._nav._navDolly = 0.0;
      scene._nav._navPan = [0.0,0.0];
      scene.clearRefine();
   }
}
function getScene(ev) {
   return scene;
}
var mpos = [0,0];
var mdown = false;
var panNav = false;
var iMacZoom = false;
var isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
// window.Animation = 'on';
window.AnimComplated = true;

var previous_anim_value = config["reset"];
function mouseDown(ev) {
   // console.log("check")

   if (isMac) {
      if (ev.srcElement.id != "calloutcanvas" && ev.target.id !== 'calloutbox_wrapper') return;
   } else {
      for (i in ev.path) {
         if (ev.path[i].id == "mainMenu" || ev.path[i].id == "footerControls")
            return;
         // console.log(ev.path[i].id)
      }
   }

   if (ev.target.id !== "infinityrt-canvas" && ev.target.id !== "calloutcanvas" && ev.target.id !== 'calloutbox_wrapper')
      return;

   window.hidePopUp();
   document.getElementById('calloutcanvas').style.opacity = 0;
   drawHotspotCircle = false;
   clearCalloutCanvas();
   // this code is used to hide pop on mouse down
   var allPopup = document.querySelector(".popup.active");
   if (allPopup != null) {
      allPopup.classList.remove("active");
   }
   var allPopupImage = document.querySelector(".popupImage.active");
   if (allPopupImage != null) {
      allPopupImage.classList.remove("active");
   }
   if (zoonOutCamStatus == true) {
      zoonOutCamStatus = false;
      // alert(zoonOutCamStatus)
      // this code is used to hide pop on mouse down
      var allPopup = document.querySelector(".popup.active");
      if (allPopup != null) {
         allPopup.classList.remove("active");
      }
      var allPopupImage = document.querySelector(".popupImage.active");
      if (allPopupImage != null) {
         allPopupImage.classList.remove("active");
      }

      window.handleZoomoutCam(window.zoomOutSequence);
   }

   handClosed();
   mdown = true;

   if (ev.shiftKey && ev.ctrlKey) {
      iMacZoom = true;
   }
   if (ev.which == 3 || ev.which == 2 || (isMac && ev.ctrlKey)) panNav = true;

   mpos = [ev.clientX - canvas.offsetLeft,ev.clientY - canvas.offsetTop];

   // scene.clearRefine();
}
function mouseUp(ev) {
   mdown = false;
   iMacZoom = false;
   if (ev.which == 3 || ev.which == 2 || panNav) panNav = false;
   handOpen();
}

function mouseOut(ev) {
   if (!mdown) return;
   mdown = false;
}

var animStoped = true;

function mouseMove(ev) {
   if (!animStoped) return;
   if (!mdown) return;
   if (window.selectedButton != "accordion_interiorFeatur") {
      window.selectedButton = "";
   }
   window.hidePopUp();
   document.getElementById('calloutcanvas').style.opacity = 0;
   var allPopup = document.querySelector(".popup.active");
   if (allPopup != null) {
      allPopup.classList.remove("active");
   }
   var allPopupImage = document.querySelector(".popupImage.active");
   if (allPopupImage != null) {
      allPopupImage.classList.remove("active");
   }
   if (ev.target.id !== "infinityrt-canvas" && ev.target.id !== "calloutcanvas")
      return;
   var s = getScene(ev);
   var mousePos = [
      ev.clientX - canvas.offsetLeft,
      ev.clientY - canvas.offsetTop,
   ];
   var mdelta = [mpos[0] - mousePos[0],mpos[1] - mousePos[1]];
   mpos = [mousePos[0],mousePos[1]];
   if (!panNav && !iMacZoom) {
      if (s._nav.NavRotation(mpos,mdelta)) s.clearRefine();
   } else if (iMacZoom) {
      var s = getScene(ev);
      const delta = normalizeWheel(ev);
      if (s._nav.NavChangeDolly(mdelta[0] * 10)) scene.clearRefine();
   } else {
      if (s._nav.NavPan(mdelta)) s.clearRefine();
   }
}

function mouseWheel(ev) {
   clearCalloutCanvas();
   for (i in ev.path) {
      if (ev.path[i].id == "mainMenu" || ev.path[i].id == "footerControls")
         return;
   }
   var s = getScene(ev);
   var delta = ev.wheelDelta;
   if (!ev) ev = window.event; /* IE7, IE8, Chrome, Safari */
   if (ev.preventDefault) ev.preventDefault(); /* Chrome, Safari, Firefox */
   ev.returnValue = false; /* IE7, IE8 */
   // var delta = -ev.deltaY;
   var deltaScene = delta * 4.3;
   if (ev.target.id !== "infinityrt-canvas" && ev.target.id !== "calloutcanvas" && ev.target.id !== 'calloutbox_wrapper')
      return;

   if (s._nav.NavChangeDolly(deltaScene,true)) {
      document.getElementById("sliderRange").value = s._nav.getZoomFactor();
      s.clearRefine();
   }
   window.hidePopUp();
   document.getElementById('calloutcanvas').style.opacity = 0;
   if (window.selectedButton != "accordion_interiorFeatur") {
      window.selectedButton = "";
   }
   setTimeout(function () {
      document.getElementById("sliderRange").value = s._nav.getZoomFactor();
   },100);
   if (zoonOutCamStatus == true) {
      zoonOutCamStatus = false;

      // this code is used to hide pop on mouse down
      var allPopup = document.querySelector(".popup.active");
      if (allPopup != null) {
         allPopup.classList.remove("active");
      }
      var allPopupImage = document.querySelector(".popupImage.active");
      if (allPopupImage != null) {
         allPopupImage.classList.remove("active");
      }
      window.handleZoomoutCam(window.zoomOutSequence);
   }
}

var touch,
   touches,
   prevTouches,
   prevDistance = null;
var firstInteraction = true;

function touchStart(event) {
   for (i in event.path) {
      if (event.path[i].id == "mainMenu" || event.path[i].id == "footerControls")
         return;
   }
   switch (event.touches.length) {
      case 1:
         touches[0].set(event.touches[0].pageX,event.touches[0].pageY,0);
         touches[1].set(event.touches[0].pageX,event.touches[0].pageY,0);
         break;
      case 2:
         touches[0].set(event.touches[0].pageX,event.touches[0].pageY,0);
         touches[1].set(event.touches[1].pageX,event.touches[1].pageY,0);
         prevDistance = touches[0].distanceTo(touches[1]);
         break;
   }
   prevTouches[0].copy(touches[0]);
   prevTouches[1].copy(touches[1]);
}
var doubleTouch = false;
//TOUCH VARIABLES NAVIGATION ************************
var touchSensitivity = 500.0;
var touchZoom = 0.01;
var touchPan = 500.0;
//***************************************************
function touchMove(event) {
   window.hidePopUp();
   document.getElementById('calloutcanvas').style.opacity = 0;
   drawHotspotCircle = false;
   clearCalloutCanvas();
   var screenX = document.getElementById("infinityrt-canvas").clientWidth;
   var screenY = document.getElementById("infinityrt-canvas").clientHeight;
   var s = getScene(event);
   event.preventDefault();
   event.stopPropagation();
   var getClosest = function (touch,touches) {
      var closest = touches[0];
      for (var i in touches) {
         if (closest.distanceTo(touch) > touches[i].distanceTo(touch))
            closest = touches[i];
      }
      return closest;
   };
   switch (event.touches.length) {
      case 1:
         if (doubleTouch == false) {
            touches[0].set(event.touches[0].pageX,event.touches[0].pageY,0);
            touches[1].set(event.touches[0].pageX,event.touches[0].pageY,0);
            if (
               s._nav.NavRotation(
                  [touches[0].x,touches[0].y],
                  [
                     ((prevTouches[0].x - touches[0].x) * touchSensitivity) / screenX,
                     ((prevTouches[0].y - touches[0].y) * touchSensitivity) / screenY,
                  ]
               )
            )
               s.clearRefine();
            if (firstInteraction) {
               firstInteraction = false;
               RT_RecordEvent(
                  "First 3D Interaction",
                  "First 3D Interaction",
                  window.ProjectTitle
               );
            } else {
               RT_RecordEvent(
                  "3D Model Interaction",
                  "Rotating",
                  window.ProjectTitle
               );
            }
         }
         break;
      case 2:
         doubleTouch = true;

         touches[0].set(event.touches[0].pageX,event.touches[0].pageY,0);
         touches[1].set(event.touches[1].pageX,event.touches[1].pageY,0);
         var distance = touches[0].distanceTo(touches[1]);
         var deltaScene = (prevDistance - distance) * touchZoom * screenX;
         if (s._nav.NavChangeDolly(-deltaScene,true)) {
            document.getElementById("sliderRange").value = s._nav.getZoomFactor();
            RT_RecordEvent("3D Model Interaction","Zooming",window.ProjectTitle);

            s.clearRefine();
         }
         prevDistance = distance;
         var offset0 = touches[0].clone().sub(getClosest(touches[0],prevTouches));
         var offset1 = touches[1].clone().sub(getClosest(touches[1],prevTouches));
         offset0.x = -offset0.x;
         offset1.x = -offset1.x;
         var mdelta2 = [
            (offset1.x * touchPan) / screenX,
            (-offset1.y * touchPan) / screenY,
         ];
         if (s._nav.NavPan(mdelta2)) s.clearRefine();
         break;
   }
   prevTouches[0].copy(touches[0]);
   prevTouches[1].copy(touches[1]);

   if (zoonOutCamStatus == true) {
      zoonOutCamStatus = false;

      // this code is used to hide pop on mouse down
      var allPopup = document.querySelector(".popup.active");
      if (allPopup != null) {
         allPopup.classList.remove("active");
      }

      var allPopupImage = document.querySelector(".popupImage.active");
      if (allPopupImage != null) {
         allPopupImage.classList.remove("active");
      }
      // if (
      //   zoomOutPort == "front" ||
      //   zoomOutPort == "keyboard" ||
      //   zoomOutPort == "left" ||
      //   zoomOutPort == "right"
      // ) {
      window.handleZoomoutCam(window.zoomOutSequence);
      // }
   }
}
function touchEnd(event) {
   setTimeout(function () {
      doubleTouch = false;
   },1000);
}

//ADDED THIS ALL ABOVE - CURSORS

var BrowserDetect = {
   init: function () {
      this.browser = this.searchString(this.dataBrowser) || "An unknown browser";
      this.version =
         this.searchVersion(navigator.userAgent) ||
         this.searchVersion(navigator.appVersion) ||
         "an unknown version";
      this.OS = this.searchString(this.dataOS) || "an unknown OS";
   },
   searchString: function (data) {
      for (var i = 0; i < data.length; i++) {
         var dataString = data[i].string;
         var dataProp = data[i].prop;
         this.versionSearchString = data[i].versionSearch || data[i].identity;
         if (dataString) {
            if (dataString.indexOf(data[i].subString) != -1)
               return data[i].identity;
         } else if (dataProp) return data[i].identity;
      }
   },
   searchVersion: function (dataString) {
      var index = dataString.indexOf(this.versionSearchString);
      if (index == -1) return;
      return parseFloat(
         dataString.substring(index + this.versionSearchString.length + 1)
      );
   },
   dataBrowser: [
      {
         string: navigator.userAgent,
         subString: "Chrome",
         identity: "Chrome",
      },
      {
         string: navigator.userAgent,
         subString: "OmniWeb",
         versionSearch: "OmniWeb/",
         identity: "OmniWeb",
      },
      {
         string: navigator.vendor,
         subString: "Apple",
         identity: "Safari",
         versionSearch: "Version",
      },
      {
         prop: window.opera,
         identity: "Opera",
         versionSearch: "Version",
      },
      {
         string: navigator.vendor,
         subString: "iCab",
         identity: "iCab",
      },
      {
         string: navigator.vendor,
         subString: "KDE",
         identity: "Konqueror",
      },
      {
         string: navigator.userAgent,
         subString: "Firefox",
         identity: "Firefox",
      },
      {
         string: navigator.vendor,
         subString: "Camino",
         identity: "Camino",
      },
      {
         // for newer Netscapes (6+)
         string: navigator.userAgent,
         subString: "Netscape",
         identity: "Netscape",
      },
      {
         string: navigator.userAgent,
         subString: "MSIE",
         identity: "Explorer",
         versionSearch: "MSIE",
      },
      {
         string: navigator.userAgent,
         subString: "Gecko",
         identity: "Mozilla",
         versionSearch: "rv",
      },
      {
         // for older Netscapes (4-)
         string: navigator.userAgent,
         subString: "Mozilla",
         identity: "Netscape",
         versionSearch: "Mozilla",
      },
   ],
   dataOS: [
      {
         string: navigator.platform,
         subString: "Win",
         identity: "Windows",
      },
      {
         string: navigator.platform,
         subString: "Mac",
         identity: "Mac",
      },
      {
         string: navigator.userAgent,
         subString: "iPhone",
         identity: "iPhone/iPod",
      },
      {
         string: navigator.platform,
         subString: "Linux",
         identity: "Linux",
      },
   ],
};
BrowserDetect.init();

function AllGeometryComplete() {
   window.scene.groupApplyState("Defer_ON");
   setTimeout(function () { },2);
}

var dragCursor;
var curBrowser = BrowserDetect.browser;
// IE doesn't support co-ordinates
var cursCoords = curBrowser == "Explorer" ? "" : " 4 4";

function handClosed() {
   dragCursor =
      curBrowser == "Firefox"
         ? "-moz-grabbing"
         : "url(images/closed_hand.cur)" + cursCoords + ", move";
   if (curBrowser == "Opera") dragCursor = "move";
   document.getElementById("infinityrt-canvas").style.cursor = dragCursor;
   document.getElementById("img-canvas").style.cursor = dragCursor;
}

function handOpen() {
   dragCursor =
      curBrowser == "Firefox"
         ? "-moz-grab"
         : "url(images/open_hand.cur)" + cursCoords + ", move";
   document.getElementById("infinityrt-canvas").style.cursor = dragCursor;
   document.getElementById("img-canvas").style.cursor = dragCursor;
}

var jsonobject;

function getCameraValues(uijson) {
   var jsonhttp = new XMLHttpRequest();
   jsonhttp.skin = this;
   jsonhttp.open("GET",uijson,true);
   jsonhttp.onload = function (e) {
      if (jsonhttp.status >= 200 && jsonhttp.status <= 299) {
         var s = jsonhttp.skin;
         jsonobject = JSON.parse(jsonhttp.response);
      }
   };
   jsonhttp.send("");
}
window.addEventListener("DOMContentLoaded",function () {
   // getCameraValues("./model_gl/config.json");
});
window.GotoPosInTimeNamedValue = (gotoposname,onComplete,onSample) => {
   const urlParams = new URLSearchParams(window.location.search);
   const myParam = urlParams.get("selfcheck");
   if (!myParam) {
   }
   var opt = undefined,
      gp = jsonobject.positions[gotoposname];
   if (gp.fovy && scene.fovy != gp.fovy) opt = { fovy: gp.fovy };
   if (gp.pos.length > 5) {
      if (!opt) opt = {};
      1;
      opt.zang = gp.pos[5];
   }
   if (window.Animation == "off" || gpTime == true) {
      gp.time = 0;
   } else {
      gp.time = 1500;
   }
      scene.gotoPosInTime(gp.pos[0],gp.pos[1],gp.pos[2],gp.pos[3],gp.pos[4],gp.time,onComplete,slowinout2,opt);
};

function slowinout2(x) {
   var a = 4.0;
   var x2 = 1.0 - x;
   var px = Math.pow(x,a);
   var px2 = Math.pow(x2,a);
   return px / (px + px2);
}
function addSequencePause(delayInMS) {
   scene.sequenceReady = false;
   setTimeout(function () {
      scene.sequenceReady = true;
      scene.clearRefine();
   },delayInMS);
}

const slowInOut = (x) => {
   var a = 2.1;
   var x2 = 1.0 - x;
   var px = Math.pow(x,a);
   var px2 = Math.pow(x2,a);

   return px / (px + px2);
};

window.addEventListener("DOMContentLoaded",function () {
   setTimeout(function () {
      if (typeof skin == "undefined")
         skin = new infinityrt_skin("./model_gl/config.json",false);
   },500);
});
ctxCallouts = null;

function HS_SimpleCallout(pt,horizontalShift,verticalShift,hotspotname,txtNum,txtValue,txtAlign,txtDist,maxWidth,textHorizontalShift) {
   if (textHorizontalShift == undefined) textHorizontalShift = 0;
   var npt = [pt[0],pt[1]];
   var nptlen = Math.sqrt(npt[0] * npt[0] + npt[1] * npt[1]);
   npt[0] /= nptlen;
   npt[1] /= nptlen;
   HS_SetOriginFromHotspot(hotspotname);

   HS_DrawLine(pt,[horizontalShift,verticalShift]);

   if (txtNum != "") {
      ctxCallouts.fillStyle = "#d8d8d8";
      HS_DrawCircle([pt[0] + 5 * npt[0],pt[1] + 5 * npt[1]],13);
      ctxCallouts.fillStyle = "black";
      HS_DrawText([pt[0] + 5 * npt[0] + 1,pt[1] + 5 * npt[1] + 1],txtNum,"Roboto",13,"bold","center");
   }
   if (mob) {
      HS_DrawText([pt[0] + txtDist * npt[0] + textHorizontalShift,pt[1] + (5 + txtDist) * npt[1],],txtValue,"Roboto",13,"bold",txtAlign,maxWidth);
   } else if (isipad) {
      HS_DrawText([pt[0] + txtDist * npt[0] + textHorizontalShift,pt[1] + (5 + txtDist) * npt[1],],txtValue,"Roboto",16,"bold",txtAlign,maxWidth);
   } else {
      HS_DrawText([pt[0] + txtDist * npt[0] + textHorizontalShift,pt[1] + (5 + txtDist) * npt[1],],txtValue,"Roboto",16,"bold",txtAlign,maxWidth);
   }
}

//for circleDraw
function HS_SimpleCalloutCircle(pt,horizontalShift,verticalShift,hotspotname,txtNum,txtValue,txtAlign,txtDist,maxWidth,textHorizontalShift) {
   if (textHorizontalShift == undefined) textHorizontalShift = 0;
   var npt = [pt[0],pt[1]];
   var nptlen = Math.sqrt(npt[0] * npt[0] + npt[1] * npt[1]);
   npt[0] /= nptlen;
   npt[1] /= nptlen;
   HS_SetOriginFromHotspot(hotspotname);
   HS_DrawLine(pt,[horizontalShift,verticalShift]);
   if (txtNum != "") {
      ctxCallouts.fillStyle = "#EEEEEE";
      HS_DrawCircle([pt[0] + 5 * npt[0],pt[1] + 5 * npt[1]],10);
      ctxCallouts.fillStyle = "black";
      HS_DrawText(
         [pt[0] + 5 * npt[0] + 1,pt[1] + 5 * npt[1] + 1],
         txtNum,
         "Roboto",
         12,
         "",
         "center"
      );
   }
}
var lineHeight;
if (mob) {
   lineHeight = 11;
} else if (isipad) {
   lineHeight = 15;
} else {
   lineHeight = 20;
}

function HS_SetOriginFromHotspot(name) {
   var pos2D = scene.projectPoint(scene.getObjectLocation(name,true));
   pos2D[0] = pos2D[0] * 0.5 + 0.5;
   pos2D[1] = pos2D[1] * 0.5 + 0.5;
   pos2D[1] = 1.0 - pos2D[1];
   pos2D[0] *= calloutcanvas.width;
   pos2D[1] *= calloutcanvas.height;
   HS_SetOrigin(pos2D);
   ctxCallouts.fillStyle = "black";
}

function HS_SetOrigin(pt) {
   ctxCallouts.resetTransform();
   ctxCallouts.translate(pt[0],pt[1]);
   var scale = calloutcanvas.height / 800;
   ctxCallouts.scale(scale,scale);
}

function HS_DrawLine(pt0,pt1) {
   ctxCallouts.strokeStyle = "#979797";
   ctxCallouts.beginPath();
   ctxCallouts.moveTo(pt0[0],pt0[1]);
   ctxCallouts.lineTo(pt1[0],pt1[1]);
   ctxCallouts.stroke();
   //ctxCallouts.strokeStyle = '#0076CE';
}

function HS_DrawRect(x,y,width,height) {
   ctxCallouts.fillStyle = "#EEEEEE";
   ctxCallouts.fillRect(x,y,width,height);
}

function HS_DrawLine_blue(pt0,pt1) {
   ctxCallouts.strokeStyle = "blue";
   ctxCallouts.beginPath();
   ctxCallouts.moveTo(pt0[0],pt0[1]);
   ctxCallouts.lineTo(pt1[0],pt1[1]);
   ctxCallouts.stroke();
   //ctxCallouts.strokeStyle = '#0076CE';
}
function HS_DrawLine2(pt0,pt1) {
   ctxCallouts.beginPath();
   ctxCallouts.moveTo(pt0[0],pt0[1]);
   ctxCallouts.lineTo(pt1[0],pt1[1]);
   ctxCallouts.stroke();
   //ctxCallouts.strokeStyle = '#0076CE';
   ctxCallouts.strokeStyle = "blue";
}

function HS_DrawCircle(pt,radius) {
   ctxCallouts.beginPath();
   ctxCallouts.ellipse(pt[0],pt[1],radius,radius,0,0,2 * Math.PI);
   ctxCallouts.fill();
}

function HS_DrawText(pt,text,font,fontsize,fontStyle,txtalign,maxWidth,lineHeight,linheight) {
   if (text == undefined) {
      text = "";
   }
   text = text.toString();
   ctxCallouts.font = `${fontStyle} ${fontsize}px ${font}`;
   ctxCallouts.textAlign = txtalign;
   ctxCallouts.textBaseline = "middle";
   ctxCallouts.lineHeight = linheight + "px ";
   var words = text.split(" ");
   var line = "";
   for (var n = 0; n < words.length; n++) {
      var testLine = line + words[n] + " ";
      var metrics = ctxCallouts.measureText(testLine);
      var testWidth = metrics.width;
      if ((testWidth > maxWidth && n > 0) || words[n] == "<br>") {
         if (words[n] == "<br>") words[n] = "";
         ctxCallouts.fillText(line,pt[0],pt[1]);

         if (words[n] != "<br>") {
            line = words[n] + " ";
         }
         pt[1] += lineHeight;
      } else {
         line = testLine;
      }
   }

   ctxCallouts.fillText(line,pt[0],pt[1]);
}
var calloutcanvas = null,
   ctxCallouts = null;

var hotspotOn;

function setHotSpot(divid,hotsoptName,leftNum,topNum,hotspotopacityspeed) {
   var leftNumHolder = leftNum;
   var viewCameraZV = [
      sceneViewMatrix[8],
      sceneViewMatrix[9],
      sceneViewMatrix[10],
   ];
   var hotspotopacityspeedConst = 3.0;
   var pos2Dpoint = [];
   var norm3Dpoint1 = scene.projectPoint(
      scene.getObjectLocation(hotsoptName,true)
   );

   var hotspotopacity1 =
      infinityrt_dp(norm3Dpoint1,viewCameraZV) * hotspotopacityspeedConst -
      hotspotopacityspeed;

   if (hotspotopacity1 > 0 && hotspotOn == false) hotspotopacity1 = 1.0;
   if (hotspotopacity1 < 0.0) hotspotopacity1 = 1.0;
   else if (hotspotopacity1 > 1.0) hotspotopacity1 = 1.0;

   if (document.getElementById(divid)) {
      document.getElementById(divid).style.opacity = hotspotopacity1;
   }

   var hotspotClass = document.getElementsByClassName("hotspots");
   if (hotspotopacity1 == 0) {
   } else {
      if (document.getElementById(divid)) {
         var allPopup = document.querySelector(".popup.active");
      }
   }
   pos2Dpoint = scene.projectPoint(scene.getObjectLocation(hotsoptName,true));
   calloutcanvas = window.document.getElementById("calloutcanvas");
   pos2Dpoint[0] = pos2Dpoint[0] * 0.5 + 0.5;
   pos2Dpoint[1] = pos2Dpoint[1] * 0.5 + 0.5;
   pos2Dpoint[1] = 1.0 - pos2Dpoint[1];
   pos2Dpoint[0] *= calloutcanvas.width;
   pos2Dpoint[1] *= calloutcanvas.height;

   if (document.getElementById(divid)) {
      if (window.devicePixelRatio >= 2) {
         pos2Dpoint[0] = pos2Dpoint[0] / 2;
      }
      window.document.getElementById(divid).style.left =
         pos2Dpoint[0] + leftNumHolder + "px";
   }
}

window.addEventListener("DOMContentLoaded",function () {
   getCameraValues("./model_gl/config.json");
});

window.addEventListener("DOMContentLoaded",function () {
   if (mob && !isipad) document.body.classList.add('mobview');
   // if(iOSAgent[0] === 'iPhone') { 
   //    alert("iPhone detected");     
   // }
   // if(mob && !iOSAgent) alert("android detected");
   // else if (isipad && window.innerWidth < window.innerHeight) document.body.classList.add('ipadPortraitview');
   // else if (isipad && window.innerWidth > window.innerHeight) document.body.classList.add('ipadLandscapeview');

   if (document.getElementById("close")) {
      document.getElementById("close").addEventListener("click",function () {
         this.parentElement.classList.remove("active");
      });
   }
   if (document.getElementById("btnXR-iphone")) {
      document
         .getElementById("btnXR-iphone")
         .addEventListener("click",function () {
            window.usdzRTClicked();
         });
      document.getElementById("btnXR-iphone").style.display = "inline-block";
   }

   if (document.getElementById("btnXR-ipad")) {
      document
         .getElementById("btnXR-ipad")
         .addEventListener("click",function () {
            window.usdzRTClicked();
         });
      document.getElementById("btnXR-ipad").style.display = "inline-block";
   }
});

const fadeIn = (callback) => {
   document.getElementById("fadeInOut").style.zIndex = 99;
   document.getElementById("fadeInOut").style.opacity = 1;
   document.getElementById("fadeInOut").style.transition = "all 0.5s";
   window.setTimeout(callback,500);
};

const fadeOut = () => {
   document.getElementById("fadeInOut").style.zIndex = 0;
   document.getElementById("fadeInOut").style.opacity = 0;
   document.getElementById("fadeInOut").style.transition = "all 0.5s";
};

//create your own  functions for cameras

window.hidePopUp = () => {
   // clearTimeout(intervalClearID)
   isClear = true;
   scene.groupApplyState("Swivel_DIM_OFF");
   scene.groupApplyState("Pivot_DIM_OFF")
   scene.groupApplyState("Height_DIM_OFF")
   scene.groupApplyState("Tilt_DIM_OFF")

   hideDimensions();
   var allPopup = document.querySelector(".popup.active");
   if (allPopup != null) {
      allPopup.classList.remove("active");
   }

   var allPopupImage = document.querySelector(".popupImage.active");
   if (allPopupImage != null) {
      allPopupImage.classList.remove("active");
   }

   var popupImage = document.querySelectorAll(".popupImage.active");
   for (var i = 0; i <= popupImage.length - 1; i++) {
      popupImage[i].classList.remove("active");
   }
   var popup = document.querySelectorAll(".popup.active");
   for (var i = 0; i <= popup.length - 1; i++) {
      popup[i].classList.remove("active");
   }
   // setTimeout(() => {
      drawHotspotCircle = false;
      clearTimeout(popupTimeoutRef)
      clearCalloutCanvas();
   // },500);

   document.getElementById("logoContainer").classList.remove("goldLogo");
   document.getElementById("logoContainer").classList.remove("platinumLogo");
};


function setupImg(url) {
   var image = document.createElement('img');
   image.src = url;
   return image;
}

var staticImage = setupImg('./images/DE_2064_ScreenFill.webp');
// console.log(staticImage)
//Add static img end

function setupVideo(url) {
   var video = document.createElement('video');
   video.style.position = 'absolute';
   video.style.zIndex = '-99';
   var playing = false;
   var timeupdate = false;
   if ((navigator.userAgent.indexOf('Mac') != -1) || (navigator.userAgent.indexOf('iPhone') != -1) || (navigator.userAgent.indexOf('iPad') != -1) || (navigator.userAgent.indexOf('iPod') != -1)) {
      video.playsInline = true;
   } else {
      video.autoplay = true;
   }
   // video.playsInline = true;
   // video.autoplay = true;
   video.muted = true;
   video.loop = true;
   // Waiting for these 2 events ensures
   // there is data in the video
   video.addEventListener('playing',function () {
      playing = true;
      checkReady();
   },true);
   video.addEventListener('timeupdate',function () {
      timeupdate = true;
      checkReady();
   },true);
   video.src = url;
   video.play();

   function checkReady() {
      if (playing && timeupdate) {
         copyVideo = true;
      }
   }
   return video;
}


var videoHolder = window.setupVideo('./video/Screenfill.mp4');

const getLangUrl = () => {
   var queryString = window.location.href.split("?")[1];
   let userLang;
   let isUserLang;

   if (queryString) {
      var params = queryString.split("&");
      for (var i = 0; i < params.length; i++) {
         if (params[i].toLowerCase().indexOf("locale=") >= 0) {
            userLang = params[i].replace("locale=","");
            isUserLang = true;
            break;
         }
      }
      if (!isUserLang) {
         userLang = "EN";
      }
   } else {
      userLang = "EN";
   }
   return userLang.toUpperCase();
};

window.handleZoomoutCam = (sequenceName) => {
   window.scene.applySequence(window[sequenceName],() => {
      // setTimeout(() => {
      clearCalloutCanvas();
      window.hidePopUp();
      // }, 500);
      var slider = document.getElementById("sliderRange");
      if (slider != null) {
         document.getElementById("sliderRange").value =
            window.scene._nav.getZoomFactor();
         setTimeout(function () {
            document.getElementById("sliderRange").value =
               window.scene._nav.getZoomFactor();
         },1000);
      }
   });
};

var playPauseVideo = false;

window.playPausevideoClick = () => {
   // console.log('playPausevideoClick ' + playPauseVideo);
   // if (playPauseVideo) {
   // console.log("pause " + playPauseVideo);
   setTimeout(() => {
      playPauseVideo = true;
      playVideo = true;
      var tex = window.scene._Texture_ref["DE_2064_ScreenFill.jpg"];
      // console.log(tex)
      var texture = window.scene._Textures[tex.tex_id];
      // console.log(texture)
      if (texture != null) {
         var gl = window.scene.gl;
         gl.bindTexture(gl.TEXTURE_2D,texture);
         gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
         gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,
            gl.RGBA,gl.UNSIGNED_BYTE,staticImage);
      }
      window.scene.clearRefine();
   },500)
   // } else {
   //    console.log("play " + playPauseVideo);
   //    setTimeout(() => {
   //       playPauseVideo = true;
   //       playVideo = true;
   //       window.scene.clearRefine();
   //    },500)
   //    console.log("check" + playPauseVideo)
   // }
}

window.setMediaData = function (menu_object,curPopupId) {
   var myDataPopupCss =
      Object.keys(menu_object[0]).length !== 0 && menu_object[0];

   let setWindowWidth;
   // console.log(setWindowWidth);
   if (window.innerWidth >= 800 && window.innerWidth <= 1024) {
      setWindowWidth = 900;
   } else if (window.innerWidth >= 1025 && window.innerWidth <= 1180) {
      setWindowWidth = 1025;
   } else if (window.innerWidth >= 1181 && window.innerWidth <= 1280) {
      setWindowWidth = 1150;
   } else if (window.innerWidth >= 1281 && window.innerWidth <= 1359) {
      setWindowWidth = 1281;
   } else if (window.innerWidth >= 1360 && window.innerWidth <= 1439) {
      setWindowWidth = 1360;
   } else if (window.innerWidth >= 1440 && window.innerWidth <= 1599) {
      setWindowWidth = 1440;
   } else if (window.innerWidth >= 1600 && window.innerWidth <= 1919) {
      setWindowWidth = 1600;
   } else if (window.innerWidth >= 1920 && window.innerWidth <= 2300) {
      setWindowWidth = 1920;
   } else if (window.innerWidth >= 2301 && window.innerWidth <= 2560) {
      setWindowWidth = 2301;
   } else if (window.innerWidth >= 2561 && window.innerWidth <= 2880) {
      setWindowWidth = 2560;
   } else if (window.innerWidth >= 2881 && window.innerWidth <= 3840) {
      setWindowWidth = 2880;
   } else if (window.innerWidth > 3840) {
      setWindowWidth = 3840;
   } else if (window.isipad && window.innerWidth > window.innerHeight) {
      setWindowWidth = 1025;
   } else {
      setWindowWidth = 1920;
   }

   if (window.innerWidth > window.innerHeight) {
      // alert(setWindowWidth)
      let popupLeftPos = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].left : myDataPopupCss[1920].left;
      let popupTopPos = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].top : myDataPopupCss[1920].top;
      let popupWidth = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].width : myDataPopupCss[1920].width;
      let popupHeight = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].height : myDataPopupCss[1920].height;
      let popupRightPos = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].right : myDataPopupCss[1920].right;
      let popupBottomPos = myDataPopupCss[setWindowWidth] ? myDataPopupCss[setWindowWidth].bottom : myDataPopupCss[1920].bottom;
      document.getElementById(curPopupId).style.left = popupLeftPos
      document.getElementById(curPopupId).style.top = popupTopPos
      document.getElementById(curPopupId).style.width = popupWidth
      document.getElementById(curPopupId).style.height = popupHeight
      document.getElementById(curPopupId).style.right = popupRightPos
      document.getElementById(curPopupId).style.bottom = popupBottomPos

   }
};
var handleMobileCallout = (popupContent, popupContent1, popupId, menu_object) => {
   let requireCalloutBoxTime = menu_object['requireCalloutBoxTime']
   //code to remove the previous callout content for the mobile so on every click it will get the filterd menu data;
   if (document.querySelector(`#menu_id_${window.prevID}`)) {
      const prevContent = document.querySelector(`#menu_id_${window.prevID}`).querySelector('.hotspots_div');
      if (prevContent !== null) {
         document.querySelector(`#menu_id_${window.prevID}`).removeChild(prevContent);
      }
   }
   const reqtime = (menu_object['id'] === "qap") ? 1800 : 1;
   if (!popupContent) return;
   const currentListItem = document.querySelector(`#menu_id_${popupId}.subMenuBtn`);
   if (popupContent && menu_object['popupVisibility'] && window.innerHeight > window.innerWidth) {
      popupContent = popupContent.length > 0 ? `
       <ol type="1" style="list-style-type: decimal;">
       ${popupContent.map((content) => {
         let isSubText = false;
         isSubText = content.hasOwnProperty("subText")
         // console.log(isSubText,"1682")
         return content.text && `<li ${content.specialClass ? `class="${content.specialClass}"` : ''}>
       ${content.text}
       ${!isSubText ? `</li>` : `<ul class="subTextBulletUl"> ${renderSubText(content.subText)} </ul></li>`}`
      }).join('')}
      </ol>
    `: '';

      popupContent1 = popupContent1.length > 0 ? `
    <ol type="1" style="list-style-type: none; margin-left: -20px;">
   ${popupContent1.map((content1) => {
         let isSubText = false;
         isSubText = content1.hasOwnProperty("subText")

         return `<li class="disclaimerItalics_mob">
     ${content1.text1}
    ${!isSubText ? `</li>` : `<ul class="subTextBulletUl"> ${renderSubText(content1.text1)} </ul></li>`}`
      }).join('')}
</ol> 
 ` : '';

      const hotspotDivContainer = document.createElement('div');
      hotspotDivContainer.classList.add('hotspots_div');
      hotspotDivContainer.classList.add(`${popupId}hotspots_Mob`);
      hotspotDivContainer.innerHTML = popupContent;
      currentListItem.appendChild(hotspotDivContainer);

      window.popupTimeoutRef = setTimeout(() => {
         drawHotspotCircle = true;
         scene.clearRefine();
      }, window.animationStatus == 'on' ? requireCalloutBoxTime :  1);
      if (popupContent1 === '') return;
      const hotspotDivContainer2 = document.createElement('div');
      hotspotDivContainer2.classList.add('hotspots_div');
      hotspotDivContainer2.classList.add(`${popupId}hotspots_Mob_content`);
      hotspotDivContainer2.innerHTML = popupContent1;
      hotspotDivContainer.appendChild(hotspotDivContainer2);
   }
}

const createImagePopup = (menu_object) => {
   if (menu_object["imagePopupVisibility"]) {
      imageElement.src = menu_object["imagePopup"];
      // console.log(menu_object["imagePopup"]);
      document
         .getElementById("popupImageContainer")
         .appendChild(imageElement);
   }

   let popupImage = "";
   if (menu_object["imagePopupVisibility"]) {
      popupImage = `<div class="popupImage" id="${menu_object["imagePopupId"]}">
      <img src=${menu_object["imagePopup"]} />
      </div>`;
   }

   document.getElementById(`popupImageContainer`).innerHTML = popupImage;
   menu_object["imagePopupId"] && document.getElementById(`${menu_object["imagePopupId"]}`).classList.add("active");
   menu_object["imagePopupId"] && (document.getElementById(`${menu_object["imagePopupId"]}`).style.position = "absolute");

}
window.handleDesktopPopupCallout = function (requiredCallouts,menu_object) {
   // console.log(menu_object["popupHeading"]);
   if (!menu_object) return;
   if (!requiredCallouts) return;

   let requireCalloutBoxTime = menu_object["requireCalloutBoxTime"];
   var curPopupId = menu_object["popupId"];
   window.popupTimeoutRef = setTimeout(() => {
         portClicked = menu_object;
         let currentContent = requiredCallouts;
         if (requiredCallouts && menu_object["popupVisibility"] && window.innerWidth > window.innerHeight) {
            createImagePopup(menu_object)
            let popupContent = `<div class="popup ${isPopupEditable ? "draggable" : ""}" id="${menu_object["popupId"]}">
         ${menu_object["popupHeading"] !== undefined ? `<h2>${menu_object["popupHeading"]}</h2>` : ""}
         <div class="content">
          <ol type="1">
          ${currentContent.map((content) => {
            let isSubText = false;
            isSubText = content.hasOwnProperty("subText")
            return content.text && `<li ${content.specialClass ? `class="${content.specialClass}"` : ''}>
          ${content.text}
          ${!isSubText ? `</li>` : `<ul class="subTextBulletUl"> ${renderSubText(content.subText)} </ul></li>`}`
         }).join('')}
          </ol>
         </div>

         <div class="content1">
           ${menu_object.content1.length > 0 ? `<div class="content1">
            ${menu_object.content1.map((content1) => {
                        return `<p>${content1.text1}</p>`;
                     }).join("")}
         </div>`: ""}
       </div>

       </div>`;
            document.getElementById(`popupContainer`).innerHTML += popupContent;

            document.getElementById(`${menu_object["popupId"]}`).classList.add("active");
            document.getElementById(`${menu_object["popupId"]}`).style.position = "absolute";
            window.setMediaData(menu_object["media"],curPopupId);

            if (document.getElementById("close")) {
               document
                  .getElementById("close")
                  .addEventListener("click",function () {
                     this.parentElement.classList.remove("active");
                  });
            }
            resizeCanvas();
         }

         AnimComplated = true;
         drawHotspotCircle = true;
      }, window.animationStatus == 'on' ? requireCalloutBoxTime :  1);
};

var clearCalloutTime;
window.handleCallout = (menu_object) => {
   let currentContent = menu_object["content"];
   if (!currentContent) return;
   let currPopupId = menu_object["id"];
   var currPopupContent1 = menu_object["content1"];
   let isContentType = currentContent.every((item) =>
      item.hasOwnProperty("type")
   );
   let requireCalloutBoxTime = menu_object["requireCalloutBoxTime"];
   let isDefaultType = currentContent.every(
      (item) => item.type === "" || item.type !== window.hotspotTypeWanLan
   );
   let drawHotspot;
   const requiredCallouts = currentContent.filter(
      (item) => item.type === window.hotspotTypeWanLan
   );

   if (isContentType && !isDefaultType) {
      if (
         window.mob || (window.isipad && window.innerHeight > window.innerWidth)
      ) {
         window.handleMobileCallout(
            requiredCallouts,
            currPopupContent1,
            currPopupId,
            menu_object
         );
         drawHotspot = requiredCallouts;
      } else {
         window.handleDesktopPopupCallout(requiredCallouts,menu_object);
         drawHotspot = requiredCallouts;
      }
   } else {
      if (
         window.mob || (window.isipad && window.innerHeight > window.innerWidth)
      ) {
         window.handleMobileCallout(
            currentContent,
            currPopupContent1,
            currPopupId,
            menu_object
         );
         drawHotspot = currentContent;
      } else {
         window.handleDesktopPopupCallout(currentContent,menu_object);
         drawHotspot = currentContent;
      }
   }
   calloutObj = drawHotspot;

};


var firstClicked = true;

window.execute_all = (menu_object) => {
clearTimeout(window.pivotdimtime);
clearTimeout(window.swiveldimtime);
clearTimeout(window.tiltdimtime);
clearTimeout(window.heightdimtime);
clearTimeout(window.clearAnimHotspot);
hideDimensions();
   window.calloutPositionReset();
   document.getElementById("calloutcanvas").style.opacity = "";
   if (menu_object == undefined) {
      return false;
   }

   if (firstClicked) {
      if (menu_object.id === "screen") {
         //  console.log("check " + menu_object.id)
         window.playPausevideoClick();
         firstClicked = false;
      } else {
         playPauseVideo = false;
      }
   }


   AnimComplated = false;
   currentText = "";
   drawHotspotCircle = false;
      clearCalloutCanvas();
      clearTimeout(clearCalloutTime);
   zoonOutCamStatus = menu_object.zoomOutCamerStatus;
   zoomOutSequence = menu_object.zoomoutSequenceName;
   selectedSequence = menu_object.sequenceName;
   zoomOutPort = menu_object.id;
   popupContentTypeWanLan = menu_object["content"];

   if (menu_object && menu_object.hasOwnProperty("items")) {
      window.currentMenuActiveId = menu_object.id;
   }
   //code to execute sequence
   if (menu_object.sequenceName)
      window.scene.applySequence(window[menu_object.sequenceName],function () {
         // console.log(menu_object.sequenceName)

         // if (menu_object.id == "rear") {
         //    if (mob) {
         //       setTimeout(function () {
         //          window.handleCallout(menu_object);
         //       },1200);
         //    } else {
         //       setTimeout(function () {
         //          window.handleCallout(menu_object);
         //       },2200);
         //    }

         // } else {
            setTimeout(function () {
               window.handleCallout(menu_object);
            },500);
         // }


         //This timeout added to calculate zoom slider value after camera animation
         setTimeout(() => {
            window.updateSlider();
         },2000);

         AnimComplated = true;
      });
   if (menu_object.type == "adjustability") {
      if (window.currID == "height") {
         window.hotspotsList.setHotspotsActive([
            { hsname: "top_arrow_popup", isactive: true }
         ]);
            const hotspotsDivs = document.querySelector("#top_arrow_popup");
               // console.log(hotspotsDivs);
               clearAnimHotspot = setTimeout(() => {
                  hotspotsDivs.classList.add('active');
               }, 1000);
      }
      if (window.currID == "pivot") {
         window.hotspotsList.setHotspotsActive([
            { hsname: "pivot_popup", isactive: true },
            { hsname: "pivotLeft_arrow_popup", isactive: true }

         ]);
         const hotspotsDivs = document.querySelectorAll("#pivotLeft_arrow_popup, #pivot_popup");
               clearAnimHotspot = setTimeout(() => {
                   hotspotsDivs.forEach(hotspot => {
                  hotspot.classList.add('active');
                   });
               }, 1000);
      }
      if (window.currID == "swivel") {
         window.hotspotsList.setHotspotsActive([
            { hsname: "swivelLeft_popup", isactive: true },
            { hsname: "swivelRight_popup", isactive: true }

         ]);
               const hotspotsDivs = document.querySelectorAll("#swivelLeft_popup, #swivelRight_popup");
               clearAnimHotspot = setTimeout(() => {
                   hotspotsDivs.forEach(hotspot => {
                  hotspot.classList.add('active');
                   });
               }, 1000);
      }
      if (window.currID == "tilt") {
         window.hotspotsList.setHotspotsActive([
            { hsname: "tiltLeft_popup", isactive: true },
            { hsname: "tiltRight_popup", isactive: true }

         ]);
          const hotspotsDivs = document.querySelectorAll("#tiltLeft_popup, #tiltRight_popup");
               clearAnimHotspot = setTimeout(() => {
                   hotspotsDivs.forEach(hotspot => {
                  hotspot.classList.add('active');
                   });
               }, 1000);
      }
   } else {
      
      // Remove active class from all callout boxes
      window.hotspotsList.setHotspotsActive([
         { hsname: "top_arrow_popup", isactive: false },
         { hsname: "pivot_arrow", isactive: false },
         { hsname: "pivotLeft_arrow_popup", isactive: false },
         { hsname: "swivelLeft_popup", isactive: false },
         { hsname: "swivelRight_popup", isactive: false },
         { hsname: "tiltLeft_popup", isactive: false },
         { hsname: "tiltRight_popup", isactive: false }
      ])
   }
   // if (menu_object.type == "adjustability") {
   //    let activeHotspots = document.querySelectorAll('.calloutbox.active');
   //    // console.log(activeHotspots);
   //    let activeHotspotsArr = [...activeHotspots];
   //    activeHotspotsArr.forEach(hotspot => {
   //       hotspot.classList.remove('active');
   //    });

   //    let hotspotsDivs = document.querySelectorAll('.hsParentType_' + menu_object.type);
   //    let hotspotsDivsArr = [...hotspotsDivs];
   //    // console.log(hotspotsDivs);
   //    setTimeout(() => {
   //       hotspotsDivsArr.forEach(hotspot => {
   //          hotspot.classList.add('active');


   //          // console.log(hotspotsDivsArr);
   //       });
   //    }, 1600);

   window.RT_RecordEvent(
      window.selectedButtonType.split("accordion_")[1],
      menu_object["title"],
      window.ProjectTitle
   );
};
$(document).ready(function () {
   $(".accordionContent ul").on("click",function () {
      $(".active").remove("active");
   });
});

var calloutData;
var calloutObj = null;
function hotspotDrawonCanvas(obj,requireCalloutBoxTime) {
   calloutObj = obj;
   calloutcanvas = window.document.getElementById("calloutcanvas");
   ctxCallouts = calloutcanvas.getContext("2d");
   ctxCallouts.resetTransform();
   ctxCallouts.clearRect(0,0,calloutcanvas.width,calloutcanvas.height);
   clearTimeout(calloutData);
   obj.forEach((hotspot) => {
      if (hotspot.hotspotNumber !== undefined) {
         HS_SimpleCalloutCircle([-1,0],-1,0,hotspot.nameOf3DObject,hotspot.hotspotNumber,"","center",0,10,0); //circle1
      }
   });

   hasCalloutText = obj.some(
      (hotspot) => hotspot.nameOf3DObjectForText !== undefined
   );

   // if (hasCalloutText) {
   //   drawCallout();
   // }
}

function drawCallout() {
   // if (i == obj.length - 1) i = 0;
   drawHotspotCircle = false;
   clearCalloutCanvas();
   // if (currentText === "Screen share") {
   //   HS_SimpleCallout([-1, 0], -1, 0, "collab_Hotspot_3", "", currentText, "left", 0, 100, 0);
   // }
   // if (currentText === "Video on/off") {
   //   HS_SimpleCallout([-1, 0], -1, 0, "collab_Hotspot_4", "", currentText, "left", 0, 100, 0);
   // }
   // if (currentText === "Chat") {
   //   HS_SimpleCallout([-1, 0], -1, 0, "collab_Hotspot_2", "", currentText, "left", 0, 100, 0);
   // }
   // if (currentText === "Microphone mute/unmute") {
   //   HS_SimpleCallout([-1, 0], -1, 0, "collab_Hotspot_1", "", currentText, "left", 0, 500, 0);
   // }
   calloutObj.forEach((hotspot) => {
      if (currentText === hotspot.hotspotText) {
         HS_SimpleCallout([-1,0],-1,0,hotspot.nameOf3DObjectForText,"",hotspot.hotspotText,"left",0,500,0);
      }
   });

   // intervalClearID = setTimeout(() => drawCallout(i + 1), 1500);
}

function clearCalloutCanvas() {
   calloutcanvas = window.document.getElementById("calloutcanvas");
   ctxCallouts = calloutcanvas.getContext("2d");
   ctxCallouts.resetTransform();
   ctxCallouts.clearRect(0,0,calloutcanvas.width,calloutcanvas.height);
}

var isPopupEditable = false;
var startPopupDrag = false;
let popupAttribute;
document.addEventListener("DOMContentLoaded",(event) => {
   const queryString = window.location.search;
   const urlParams = new URLSearchParams(queryString);
   const editpopup = urlParams.get("edit");

   if (editpopup) {
      isPopupEditable = true;
      /*Popup Attribute will show in this div */
      popupAttribute = document.createElement("div");
      popupAttribute.className = "popupAttribute";
      popupAttribute.style.display = "none";
      document.body.insertAdjacentElement("afterbegin",popupAttribute);
   }
});

var curruntTargetPopup = null;
document.addEventListener("mousedown",function (event) {
   // const popupAttribute = document.querySelector('.popupAttribute');
   const target = event.target.closest(".draggable"); // Or any other selector.
   if (target === null) return;
   else {
      startPopupDrag = true;
      curruntTargetPopup = target;
      popupAttribute.style.display = "block";
      // console.log(target);
      // console.log(window.innerWidth);
      var currentLeft = parseFloat(target.style.left);
      if (target.style.left.includes("%")) {
         // console.log("currentLeft",currentLeft);
         var popupLeftinPX = (currentLeft / 100) * window.innerWidth;
         // console.log("popupLeftinPX",popupLeftinPX);
         curruntTargetPopup.style.left = popupLeftinPX + "px";
      }
   }
});
document.addEventListener("mouseup",function (event) {
   if (startPopupDrag) startPopupDrag = false;
});
document.addEventListener("mousemove",function (event) {
   var compStyles;
   var skipDragging = false;
   if (curruntTargetPopup != null) {
      compStyles = window.getComputedStyle(curruntTargetPopup);
      if (
         event.clientX + 100 >=
         parseInt(compStyles.width) + parseInt(curruntTargetPopup.style.left)
      ) {
         skipDragging = true;
      }
   }

   if (!startPopupDrag) return;
   // console.log("skipDragging",skipDragging);
   const target = event.target.closest(".draggable");
   mousePosition = {
      x: event.clientX,
      y: event.clientY,
      xPercent: ((this.x / window.innerWidth) * 100).toFixed(2),
      yPercent: ((this.y / window.innerHeight) * 100).toFixed(2),
   };
   // console.log("left",((mousePosition.x / window.innerWidth) * 100).toFixed(2));
   // console.log("top",((mousePosition.y / window.innerHeight) * 100).toFixed(2));

   let curruntTargetPopupLeftPerc = (
      (mousePosition.x / window.innerWidth) *
      100
   ).toFixed(2);
   let curruntTargetPopupTopPerc = (
      (mousePosition.y / window.innerHeight) *
      100
   ).toFixed(2);

   if (!skipDragging) {
      curruntTargetPopup.style.left = mousePosition.x + "px";
      curruntTargetPopup.style.top = mousePosition.y + "px";
      curruntTargetPopup.style.bottom = "unset";
   }

   popupAttribute.innerHTML = `ID: ${curruntTargetPopup.id} <br>
   left: ${curruntTargetPopupLeftPerc} %<br>
   top: ${curruntTargetPopupTopPerc} %<br>
   width: ${compStyles.width} <br>
   Height: ${compStyles.height} <br>
   `;
});

// window.reverseAllAnim = function () {
//   stopCollaborationClicks();
//   F_Keys_Animation_OFF_seq();
//   window.scene.animPlayAllChildrenInTime("K_KEY",1,0);
//   window.scene.groupApplyState("overlay_highlight_alpha_off");
//   window.scene.groupApplyState("connector_off");
//   window.scene.animPlayAllChildrenInTime("KICKSTAND",0,0);
//   window.scene.groupApplyState("default_wire_on");
//   window.scene.clearRefine();

// }

//This function is called to close the error message in mobile
function arerrorContentClose() {
   if (document.getElementById("arnotsupport") != null) document.getElementById("arnotsupport").style.display = 'none';
}
function calloutPositionReset() {
   hotspotsList.hslist = [];
   hotspotsList.addHotspotsFromDOM("tempHotspot");
}
function hideDimensions() {
  let activeHotspots = document.querySelectorAll('.calloutbox.active');
      // console.log(activeHotspots);
      let activeHotspotsArr = [...activeHotspots];
      activeHotspotsArr.forEach(hotspot => {
         hotspot.classList.remove('active');
      });

}