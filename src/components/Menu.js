import React,{ useState,useEffect } from 'react';
import SubmenuList from './SubmenuList';
import HowToUse from './HowToUse';
import Howtousenew from './Howtousenew';
import FooterControl from './FooterControls';
import ReactDOM from 'react-dom';
import Hotspots from './Hotspots';

import Features from './Features';
const Menu = () => {
   const [myJson,setMyJson] = useState([]);
   const [menuList,setMenuList] = useState([]);
   const [uiDataList,setuiDataList] = useState({});
   const [featureMenuList,setfeatureMenuList] = useState([]);
   const [openCloseOnOff,setOpenCloseOnOff] = useState(false);
   const [backliteOnOff,setBackliteOnOff] = useState(false);

   const [buttonArray,setbuttonArray] = useState([]);
   const [buttonArrayObjectList,setbuttonArrayObjectList] = useState([]);
   const [widthUpdate,setwidthUpdate] = useState(false);
   const [updatefeatureType,setupdatedfeatureType] = useState('wwan');
   const [productTitle,setProductTitle] = useState([]);
   // setwidthUpdate(window.mob)
   let howtoUseD = false;
   window.getData = (languagename) => {
      fetch('data.json'
         ,{
            headers: {
               'Content-Type': 'application/json',
               'Accept': 'application/json'
            }
         }
      )
         .then(function (response) {
            return response.json();
         })
         .then(function (mydata) {
            return mydata;

         }).then(function (setmydata) {
            setMyJson(setmydata);

            document.title = setmydata.ProjectTitle;
            window.ProjectTitle = setmydata.ProjectTitle;
            // window.productId = setmydata.productId;
            window.selectedConfig.name = setmydata.productId;
            window.selectedConfig.currentFeatureSubMenuChecked = `menu_id_${setmydata['currentFeatureSubmenuOneChecked']}`
            window.selectedConfig.currentFeatureSubmenuTwoChecked = `menu_id_${setmydata['currentFeatureSubmenuTwoChecked']}`
            window.preActiveFeatureSubMenuIdOne = `menu_id_${setmydata['currentFeatureSubmenuOneChecked']}`
            window.preActiveFeatureSubMenuIdTwo = `menu_id_${setmydata['currentFeatureSubmenuTwoChecked']}`
            window.currentMenuActiveId = `accordion_${setmydata['currentActiveMenu']}`
            // console.log();
            let feature_list;
            let menuData;
            let uiData;
            window.langname = languagename;
            window.currentMenuActiveId = `accordion_${setmydata['currentActiveMenu']}`
               if (setmydata.menus[window.LangName] == undefined) {           
                  uiData = setmydata.menus.EN[0];

               } else {
                  uiData = setmydata.menus[window.LangName][0];
               }
            window.dataUI = uiData;
            if (window.LangName && window.LangName in setmydata['menus'] && setmydata.LangugageTranslation) {
               menuData = setmydata.menus[window.LangName].filter(val => val.featureMenu === false && val.menuVisibility !== 'hide');
               feature_list = setmydata.menus[window.LangName].filter(val => val.featureMenu === true && val.menuVisibility !== 'hide');
            }
            else {
               menuData = setmydata.menus.EN.filter(val => val.featureMenu === false && val.menuVisibility !== 'hide')
               var mobProducts = menuData[0].items;
               feature_list = setmydata.menus.EN.filter(val => val.featureMenu === true && val.menuVisibility !== 'hide');
            }
            setMenuList(menuData);
            setuiDataList(uiData);
            setfeatureMenuList(feature_list)
            langTranslationAlignment(menuData);

            if (setmydata["accordianClick"]) {
               const setAllItems = () => {
                  const allItemsObj = menuData.flatMap((obj) => [
                     obj.id,
                     ...obj.items.map((item) => item.id),
                  ]);
                  setbuttonArray(allItemsObj);
               };
               setAllItems();
               const setAllAccordion = () => {
                  const allAccordionObj = menuData.flatMap((obj) => [
                     obj,
                     ...obj.items.map((item) => item),
                  ]);
                  setbuttonArrayObjectList(allAccordionObj);
               };
               setAllAccordion();

            } else {
               menuData.map((menu) => {
                  menu.items.map(item => {
                     if (item.id !== undefined) {
                        setbuttonArray((buttonArray) => [...buttonArray,item.id]);
                        setbuttonArrayObjectList((buttonArrayObjectList) => [...buttonArrayObjectList,item]);
                     }
                  })
               })
            }
         });
   }

const langTranslationAlignment = (menuData) => {
   if (!window.dataUI) return;

   const { ui } = window.dataUI;
   document.title = ui.projectTitle;

   const elements = {
      moveText: document.getElementById('move_text'),
      rotateText: document.getElementById('rotate_text'),
      zoomText: document.getElementById('zoom_text'),
      exploreButton: document.getElementById('exploreButtton'),
      previousView: document.getElementById("previousView"),
      resetView: document.getElementById("resetView"),
      nextView: document.getElementById("nextView"),
      mobHowToUseText: document.getElementById("mobHowToUseText"),
      moveHowToUse: document.getElementById("move_how_to_use"),
      rotateHowToUse: document.getElementById("rotate_how_to_use"),
      zoomHowToUse: document.getElementById("zoom_how_to_use"),
      accordionContainer: document.getElementById("accordionContainer"),
      tooltipText: document.querySelector(".tooltiptext"),
      webXRTEXT: document.querySelector(".portraitButtonText"),
      selectProductMob: document.getElementById("select_type1"),
      mobTypeMenu: document.querySelector(".portraitButtonProducttypeMenu"),
      howPopMoveText: document.querySelector("#move span"),
      howPopRotateText: document.querySelector("#rotate span"),
      howPopZoomText: document.querySelector("#zoom span"),
      howPopMoveImg: document.querySelector("#move img"),
      howPopRotateImg: document.querySelector("#rotate img"),
      howPopZoomImg: document.querySelector("#zoom img"),
      adjustabilityText: document.querySelector("#accordion_adjustability .text")
   };

   // Set text content
   elements.moveText.innerHTML = ui.move;
   elements.rotateText.innerHTML = ui.rotate;
   elements.zoomText.innerHTML = ui.zoom;
   elements.exploreButton.innerHTML = ui.exploreProductIn3D;
   // function to set fontSize
   const setCommonFontSizeFooter = (size) => {
      elements.previousView.style.fontSize = `${size}px`;
      elements.resetView.style.fontSize = `${size}px`;
      elements.nextView.style.fontSize = `${size}px`;
   };
   const setCommonFontSizeLoaderText = (size) => {
      elements.moveText.style.fontSize = `${size}px`;
      elements.rotateText.style.fontSize = `${size}px`;
      elements.zoomText.style.fontSize = `${size}px`;
   };
   const setCommonFontSizeAccordian = (size) => {
      var radioButtons = document.querySelectorAll(".accordionContent .subMenu .subMenuBtn");
      radioButtons.forEach((item) => {
         item.style.fontSize = `${size}px`
      })
      var radioButtons = document.querySelectorAll(".accordionContainer .menu .text");
      radioButtons.forEach((item) => {
         item.style.fontSize = `${size}px`
      })
   };
   const alignHowtoPopText = (left) => {
      elements.howPopMoveText.style.left = `${left}px`;
      elements.howPopRotateText.style.left = `${left}px`;
      elements.howPopZoomText.style.left = `${left}px`;
   };
   const alignHowtoPopImg = (marginLeft) => {
      elements.howPopMoveImg.style.marginLeft = `${marginLeft}px`;
      elements.howPopRotateImg.style.marginLeft = `${marginLeft}px`;
      elements.howPopZoomImg.style.marginLeft = `${marginLeft}px`;
   };
   const langCode = ui.langcode.toLowerCase();
   switch (langCode) {
      case "da":
         if (window.mob && window.innerHeight > window.innerWidth) {

         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      case "de":
         if (window.mob && window.innerHeight > window.innerWidth) {               
            elements.mobHowToUseText.style.fontSize = '36px';
            setTimeout(() => {
               if(elements.adjustabilityText){
                  elements.adjustabilityText.style.paddingRight = '3px';
               }
            }, 700);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {
            elements.mobHowToUseText.style.fontSize = '36px';
         } else {
            // alignHowtoPopText(-26)
            // alignHowtoPopImg(158)               
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "es":
         if (window.mob && window.innerHeight > window.innerWidth) {
            if (window.isipad && window.innerHeight > window.innerWidth){
               // elements.selectProductMob.style.marginTop = '15px';
            }else{
               // elements.selectProductMob.style.marginTop = '4px';
            }
         } else if (window.isipad && window.innerHeight > window.innerWidth) {
         } else {
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "fr":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setCommonFontSizeLoaderText(37)
            setTimeout(() => {
                if (window.isipad && window.innerHeight > window.innerWidth){
                  // elements.selectProductMob.style.marginTop = '15px';
               }else{
                  // elements.selectProductMob.style.marginTop = '4px';
               }
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '14px';
               elements.mobTypeMenu.style.width = '100%';
               
            }, 1000);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {
            setCommonFontSizeLoaderText(37)
         } else {
            setCommonFontSizeLoaderText(39);
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "fr-ca":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setCommonFontSizeLoaderText(37)
            setTimeout(() => {
               // elements.selectProductMob.style.marginTop = '4px';
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               elements.webXRTEXT.style.width = '85%';
            }, 1000);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {
            setCommonFontSizeLoaderText(37)
         } else {
            setCommonFontSizeLoaderText(39);
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "it":
         if (window.mob && window.innerHeight > window.innerWidth) {
            // elements.selectProductMob.style.marginTop = '4px';
            elements.mobHowToUseText.style.fontSize = '36px';
         } else if (window.isipad && window.innerHeight > window.innerWidth) {
            elements.mobHowToUseText.style.fontSize = '36px';
         } else {
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
            setTimeout(() => {
               // setCommonFontSizeAccordian(14)
            }, 1000);
         }
         break;
      case "ja":
         if (window.mob && window.innerHeight > window.innerWidth) {

         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-19px';
         }
         break;
      case "ko":
         if (window.mob && window.innerHeight > window.innerWidth) {

         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      case "nl":
         if (window.mob && window.innerHeight > window.innerWidth) {

         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {
            // alignHowtoPopText(-26)
            // alignHowtoPopImg(158)
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "no":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setTimeout(() => {
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               if(elements.adjustabilityText){
                  elements.adjustabilityText.style.paddingRight = '3px';
               }
               // console.log(elements.adjustabilityText)
            }, 500);

         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      case "pl":
         if (window.mob && window.innerHeight > window.innerWidth) {
            // elements.selectProductMob.style.marginTop = '4px';
            setTimeout(() => {
               if(elements.adjustabilityText){
                  elements.adjustabilityText.style.paddingRight = '3px';
               }
            }, 700);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {
            // alignHowtoPopText(-26)
            // alignHowtoPopImg(158)
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "pt-br":
         if (window.mob && window.innerHeight > window.innerWidth) {
            // elements.selectProductMob.style.marginTop = '4px';
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-5px';
         }
         break;
      case "sv":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setTimeout(() => {
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               elements.webXRTEXT.style.width = '85%';
            }, 1000);
            setTimeout(() => {
               if(elements.adjustabilityText){
                  elements.adjustabilityText.style.paddingRight = '3px';
               }
            }, 700);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {
            elements.tooltipText.style.width = '250px';
            elements.tooltipText.style.top = '-8px';
         }
         break;
      case "zh-cn":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setTimeout(() => {
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               elements.webXRTEXT.style.width = '85%';
            }, 1000);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      case "zh-tw":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setTimeout(() => {
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               elements.webXRTEXT.style.width = '85%';
            }, 1000);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      case "zh-hk":
         if (window.mob && window.innerHeight > window.innerWidth) {
            setTimeout(() => {
               elements.mobTypeMenu.style.marginTop = '13px';
               elements.mobTypeMenu.style.paddingRight = '20px';
               elements.mobTypeMenu.style.width = '100%';
               elements.webXRTEXT.style.width = '85%';
            }, 1000);
         } else if (window.isipad && window.innerHeight > window.innerWidth) {

         } else {

         }
         break;
      default:
         break;
   }

}


   useEffect(() => {

      const menuref = document.querySelector('.menuContainer');
      window.mainMenuRef = menuref;

   })

   useEffect(() => {
      setTimeout(() => {
         window.getData();
      },1000);

   },[])

   window.checkWindowSize = function () {
      setwidthUpdate(window.mob)
   }

   const menuExpandCollaps = () => {
      var mainMenu = window.mainMenuRef;
      var mainMenuClass = mainMenu.classList;
      if (mainMenuClass.contains("collapsed")) {
         mainMenu.classList.remove('collapsed');
         mainMenu.classList.add('expanded');
      } else {
         mainMenu.classList.add('collapsed');
         mainMenu.classList.remove('expanded');
         var getExpandedAccordion = document.querySelectorAll('.menu.active');
         if (getExpandedAccordion.length !== 0) {
            for (var i = 0; i <= getExpandedAccordion.length; i++) {
               if (getExpandedAccordion[i] !== undefined) {
                  getExpandedAccordion[i].classList.remove('active');
                  getExpandedAccordion[i].nextSibling.style.height = '0px';
               }
            }
         }
      }

   }
   const howToUSEClick = (e) => {
      const howtoUseTabIndex = document.querySelector("#howToUSE");
      const childrenWithTabIndex = howtoUseTabIndex.querySelectorAll('[tabindex]');
      document.querySelector('#howToUSE').focus();
         if (howtoUseD) {
          childrenWithTabIndex.forEach(child => {
          child.setAttribute('tabindex', '-1');
         });

         document.getElementById('howToUSE').style.opacity = "0";
         document.getElementById('howToUSE').style.marginTop = "-100%";
         document.getElementById('howToUSE').style.animationName = "example";
         document.getElementsByClassName('HowToUseHeader')[0].style.backgroundColor = "#FFFFFF";
         document.getElementsByClassName('HowToUseHeader')[0].lastChild.style.color = "#006BBD";
         document.getElementById('howToUseMenu').firstChild.classList.remove('active');

         howtoUseD = false;
      } else {
         childrenWithTabIndex.forEach(child => {
            child.setAttribute('tabindex', '1');
         });
         document.getElementById('howToUSE').style.opacity = "1";
         if (window.isipad && window.innerWidth > window.innerHeight) {
            document.getElementById('howToUSE').style.marginTop = "2.7%";

         } else {
            document.getElementById('howToUSE').style.marginTop = "-1%";

         }
         document.getElementById('howToUSE').style.animationName = "example1";
         document.getElementsByClassName('HowToUseHeader')[0].style.backgroundColor = "#0076CE";
         document.getElementsByClassName('HowToUseHeader')[0].lastChild.style.color = "#FFFFFF";
         document.getElementById('howToUseMenu').firstChild.classList.add('active');

         howtoUseD = true;
      }
   }

   const closeHandleMenu = (event) => {
      //TabIndex Click Functionality
      const howtoUseTabIndex = document.querySelector("#howToUSE");
      const childrenWithTabIndex = howtoUseTabIndex.querySelectorAll('[tabindex]');
      event && event.preventDefault();
      if (document.getElementById('howToUSE')) {
          childrenWithTabIndex.forEach(child => {
            child.setAttribute('tabindex', '-1');
        });
      document.querySelector('#howToUseMenu').focus();
      document.getElementById('howToUSE').style.opacity = "0";
      document.getElementById('howToUSE').style.marginTop = "-100%";
      document.getElementById('howToUSE').style.animationName = "example";
      document.getElementsByClassName('HowToUseHeader')[0].style.backgroundColor = "#FFFFFF";
      document.getElementsByClassName('HowToUseHeader')[0].lastChild.style.color = "#006BBD";
      document.getElementById('howToUseMenu').firstChild.classList.remove('active');


      howtoUseD = false;
      }
   };


   const closeHandle = (event) => {
      event && event.preventDefault();
      if (document.getElementById('howToUSE')) {
         document.getElementById('howToUSE').style.opacity = "0";
         document.getElementById('howToUSE').style.marginTop = "-100%";
         document.getElementById('howToUSE').style.animationName = "example";
         document.getElementsByClassName('HowToUseHeader')[0].style.backgroundColor = "#FFFFFF";
         document.getElementsByClassName('HowToUseHeader')[0].lastChild.style.color = "#006BBD";
         document.getElementById('howToUseMenu').firstChild.classList.remove('active');

         howtoUseD = false;
      }

   };

   const accordionMenu = (e) => {
      let subMenu = document.querySelectorAll(".subMenuBtn.list")
      subMenu.forEach((item) => {
         item.classList.remove('active');
      })

      //TabIndex Click Functionality
      //make tabIndex -1
      let subMenuTabIndex1 = document.querySelectorAll(".subMenuBtn[tabIndex='1']");
      let subMenuTabIndex1Arr = [...subMenuTabIndex1];
         subMenuTabIndex1Arr.forEach(ele =>{
            ele.setAttribute("tabIndex", "-1");
         });


      window.hidePopUp();
      var mainMenu = window.mainMenuRef;
      var mainMenuClass = mainMenu.classList;

      myJson.menus.EN.map((menu_Item) => {

         if ("accordion_" + menu_Item['id'] === e.target.closest('.menu').id) {
            return window.execute_all(menu_Item);

         }
      })

      setTimeout(function () {
         var allPopup = document.querySelector('.popup.active');
         if (allPopup != null) {
            allPopup.classList.remove('active');
         }
      },500)

      if (mainMenuClass.contains("collapsed")) {
         mainMenu.classList.remove('collapsed');
         mainMenu.classList.add('expanded');
      }

      if (e.target.closest('.menu').classList.contains('active')) {
         if ((!window.mob && window.innerWidth > window.innerHeight)) {
            e.target.closest('.menu').classList.remove('active');
            e.target.closest('.menu').nextSibling.style.height = '0px';
         }
      }
      else {
         var menu_active = document.querySelectorAll('.menu');
         for (var i = 0; i <= menu_active.length - 1; i++) {
            if (menu_active[i].id !== 'howToUseMenu') {
               menu_active[i].classList.remove('active')
               menu_active[i].nextSibling.style.height = '0px';
            }
         }

         e.target.closest('.menu').classList.add('active');
         window.selectedButtonType = e.target.closest('.menu').id;
         var accordionContent = e.target.closest('.menu').nextSibling.firstChild;
         if (accordionContent != null) {
            e.target.closest('.menu').nextSibling.style.height = accordionContent.offsetHeight + 'px';
         }

         //TabIndex Click Functionality
         //make tabIndex 1
         let currentTargetAccordion = e.target.closest('.menu.active')
         let currentTargetAccordionSubMenu = currentTargetAccordion.nextSibling;
         let subMenuElement = currentTargetAccordionSubMenu.querySelectorAll('.subMenuBtn');
         let subMenuElementArr = [...subMenuElement];
               subMenuElementArr.forEach(ele => {
                     ele.setAttribute("tabIndex", "1");
                  });
      }

      if (orentation === 90) {
         closeHandle();
      }

      var selectedSubMenu = document.querySelectorAll('.subMenuBtn');
      for (var i = 0; i <= selectedSubMenu.length - 1; i++) {
         selectedSubMenu[i].classList.remove('active');
      }
      var slider = document.getElementById("sliderRange");
      if (slider != null) {
         document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor();
         setTimeout(function () { document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor(); },1000);
      }
   }
   const subMenu = (e) => {

      var selectedSubMenu = document.querySelectorAll('.subMenuBtn');
      for (var i = 0; i <= selectedSubMenu.length - 1; i++) {
         selectedSubMenu[i].classList.remove('active')
      }
      e.target.classList.add('active');
   }
   var data1 = {
      method: accordionMenu,
      method2: howToUSEClick,
      method3: subMenu,
   }
   const handleTransitions = (e) => {
      const isChecked = document.getElementById("animSwitchValue").checked;

      if (isChecked === true) {
         window.animationStatus = 'on';

      } else {
         window.animationStatus = 'off';

      }

   }
   const handleTransitionskeyPress = (e) => {
      const isChecked = document.getElementById("animSwitchValue").checked;

      if (isChecked === true) {
         window.animationStatus = 'off';
         document.getElementById("animSwitchValue").checked = false;
      } else {
         window.animationStatus = 'on';
         document.getElementById("animSwitchValue").checked = true;

      }

   }
   var animStopped = true;

   const conScreenControlHandler = (e) => {

      const isChecked = document.getElementById("onScreenControlsValue").checked;
      if (isChecked === true) {
         if (document.getElementById("footerControlDesk")) {
            document.getElementById("footerControlDesk").setAttribute("aria-hidden", "false");
         }
         if (document.getElementById("zoomSlider")) {
            document.getElementById("zoomSlider").setAttribute("aria-hidden", "false");
         }
         if (document.querySelector(".rangeslider")) {
            document.querySelector(".rangeslider").setAttribute("aria-hidden", "false");
         }
         if (document.querySelector(".myslider")) {
            document.querySelector(".myslider").setAttribute("aria-hidden", "false");
         }
         window.animation1SwitchGlobal = 'on';
         window.animationSwitchVal = 'on';

         if (window.mob && !window.isipad) {

            document.getElementById('footerControls').removeAttribute('style');
         } else if (window.isipad) {

            if (window.innerWidth > window.innerHeight) {
               document.getElementById('footerControls').style.display = 'block';
               document.getElementById('footerControls').style.bottom = "55px";
            } else {
               document.getElementById('footerControls').style.display = 'none';
            }
         } else {

            var navBtn = document.querySelectorAll('.navBtn');
            for (var i = 0; i <= navBtn.length - 1; i++) {
               navBtn[i].setAttribute("tabindex","1");
            }
            document.getElementById('footerControls').style.bottom = "55px";
         }


      } else {
         window.animation1SwitchGlobal = 'off';
         if (window.mob) {
            document.getElementById('footerControls').removeAttribute('style');
         } else if (window.isipad) {
            document.getElementById('footerControls').style.display = 'none';
         }
         else {
            document.getElementById('footerControls').style.bottom = "-155px";
            var navBtn = document.querySelectorAll('.navBtn');
            for (var i = 0; i <= navBtn.length - 1; i++) {
               navBtn[i].setAttribute("tabindex","-1");
            }
            setTimeout(function () {


               animStopped = true;
            },200);
         }

      }

   }

   const conScreenControlHandlerkeyPress = (e) => {

      const isChecked = document.getElementById("onScreenControlsValue").checked;
      if (isChecked === false) {
         window.animation1SwitchGlobal = 'on';
         window.animationSwitchVal = 'on';

         if (document.getElementById("footerControlDesk")) {
            document.getElementById("footerControlDesk").setAttribute("aria-hidden", "false");
         }
         if (document.getElementById("zoomSlider")) {
            document.getElementById("zoomSlider").setAttribute("aria-hidden", "false");
         }
         if (document.querySelector(".rangeslider")) {
            document.querySelector(".rangeslider").setAttribute("aria-hidden", "false");
         }
         if (document.querySelector(".myslider")) {
            document.querySelector(".myslider").setAttribute("aria-hidden", "false");
         }

         if (window.mob) {
            document.getElementById('footerControls').removeAttribute('style');
         }
         else if (window.isipad) {
            document.getElementById('footerControls').style.display = 'block';
         }
         else {
            document.getElementById('footerControls').style.bottom = "55px";
            var navBtn = document.querySelectorAll('.navBtn');
            for (var i = 0; i <= navBtn.length - 1; i++) {
               navBtn[i].setAttribute("tabindex","1");
            }
            document.getElementById("onScreenControlsValue").checked = true;
         }


      } else {
         window.animation1SwitchGlobal = 'off';

         if (window.mob) {
            document.getElementById('footerControls').removeAttribute('style');
         } else if (window.isipad) {
            document.getElementById('footerControls').style.display = 'none';
         }
         else {
            document.getElementById('footerControls').style.bottom = "-155px";
            document.getElementById("onScreenControlsValue").checked = false;
            var navBtn = document.querySelectorAll('.navBtn');
            for (var i = 0; i <= navBtn.length - 1; i++) {
               navBtn[i].setAttribute("tabindex","-1");
            }
            setTimeout(function () {

               animStopped = true;
            },200);
         }

      }

   }
   const handleMenuClick = (menu_object,e) => {

      let cameraId = menu_object['id'];
      let cameraName = menu_object['cameraName'];
      let cameraType = menu_object['type'];
      let productType = cameraType;

      if (menu_object.sequenceName) window.scene.applySequence(window[menu_object.sequenceName])
      var center = [0,0,0];
      window.scene._nav.SetRotationCenter(center);
      window.hidePopUp();
      window.currID = menu_object['id'];

      if (productType == "features" && menu_object['featureType'] != "Fingerprint") {
         window.featureType = menu_object['featureType'];
         if ((window.mob || window.isipad) && window.innerWidth < window.innerHeight) {
            setupdatedfeatureType(window.featureType);
         }
      }
      window.execute_all(menu_object);
      setMenuActive(cameraId,cameraType,e);
      window.prevID = menu_object['id'];
      if (orentation === 90) {
         closeHandle();
      }
   }

   const setMenuActive = (menu_id,menu_type,e) => {
      if (menu_type === 'features' && (menu_id === "fpr" || menu_id === "noFpr")) {
         const prefprActive = document.querySelector('.radioButton.fprActive');
         if (prefprActive) {
            prefprActive.classList.remove('fprActive')
            prefprActive.querySelector('input').checked = false;
         }

         setTimeout(() => {
            const featureModeBtn = document.getElementById(`menu_id_${menu_id}`);
            window.selectedConfig.currentFeatureFPRClick = featureModeBtn.id;
            if (featureModeBtn) {
               featureModeBtn.classList.add('fprActive')
               featureModeBtn.querySelector('input').checked = true;
            }
         },300);

      } else if (menu_type === 'features') {
         const prefeatureModeActive = document.querySelector('.radioButton.featureModeActive');
         if (prefeatureModeActive) {
            prefeatureModeActive.classList.remove('featureModeActive')
            prefeatureModeActive.querySelector('input').checked = false;
         }

         setTimeout(() => {
            const featureModeBtn = document.getElementById(`menu_id_${menu_id}`);
            window.selectedConfig.currentFeatureClick = featureModeBtn.id;
            if (featureModeBtn) {
               featureModeBtn.classList.add('featureModeActive')
               featureModeBtn.querySelector('input').checked = true;
            }

            var previousFPRACtive = document.getElementById(window.selectedConfig.currentFeatureFPRClick)
            if (previousFPRACtive) {
               previousFPRACtive.classList.add('fprActive');
            }
         },300);
      }


      let currentClass;
      let preActive;
      var currentActive;
      if (e != undefined) {
         currentActive = e.target.closest('li.subMenuBtn');
         currentClass = currentActive?.classList[0];
         preActive = document.querySelector('.' + currentClass + '.active');
         if ((window.mob || window.isipad) && window.innerHeight > window.innerWidth) {
            if (preActive?.id == currentActive?.id) {
               setTimeout(() => {
                  currentActive?.classList.remove('active')
               },100);
            } else {
               currentActive?.classList.add('active');
               preActive?.classList.remove('active')
            }
         } else {
            preActive?.classList.remove('active');
            currentActive?.classList.add('active');
         }
      }
      else {

         if (document.getElementById('menu_id_' + menu_id) != null) {
            currentActive = document.getElementById('menu_id_' + menu_id);
            currentClass = currentActive.classList[0];
            preActive = document.querySelector('.' + currentClass + '.active');

            if (preActive != null) {
               preActive.classList.remove('active');
            }


            if ((window.mob || window.isipad) && window.innerHeight > window.innerWidth) {
               if (preActive?.id == currentActive?.id) {
                  // console.log(currentActive,"currentActive")
                  setTimeout(() => {
                     currentActive.classList.remove('active')
                  },100);
               } else {
                  currentActive.classList.add('active')
               }
            } else {

               currentActive.classList.add('active');
            }
            window.selectedConfig.currentProductClick = currentActive.id;
         }
      }

      window.selectedConfig.currentProductClick = menu_id;
      window.selectedButton = menu_id;
      window.checkedButton = menu_id;
      window.selectedButtonType = menu_type;
      var slider = document.getElementById("sliderRange");
      if (slider != null) {
         document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor();
         setTimeout(function () { document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor(); },1000);
      }
   }
   let skipNextPreviousPortArrId = ["graphite","platinum"];

   const onPreviousMode = () => {
      window.hidePopUp();
      var center = [0,0,0];
      window.scene._nav.SetRotationCenter(center);
      var slider = document.getElementById("sliderRange");
      if (slider != null) {
         document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor();
         setTimeout(function () { document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor(); },1000);
      }

      var prevButton;
      var selectedButtonIndex = buttonArray.findIndex(element => element === window.checkedButton)
      if (!window.AnimComplated) {
         return
      }
      if (window.checkedButton == 'onResetMode' || window.checkedButton == '') {
         prevButton = buttonArray[buttonArray.length - 1];
      } else {

         prevButton = buttonArray[selectedButtonIndex - 1];
      }

      if (prevButton == undefined) { prevButton = buttonArray[buttonArray.length - 1] }

      let result = buttonArrayObjectList.find(object => object.id == prevButton);
      if (window.selectedButtonType !== result['type']) {

         expandMenu(`accordion_${result['type']}`);
      }
      if (window.productType != "colors") {
         window.storeViewID = result['id']
      }
      window.currID = result['id'];
      window.execute_all(result);
      setMenuActive(result['id'],result['type']);


      return false;

   }
   const onNextMode = () => {
      window.hidePopUp();
      var center = [0,0,0];
      window.scene._nav.SetRotationCenter(center);
      let cameraName;
      var slider = document.getElementById("sliderRange");
      if (slider != null) {
         document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor();
         setTimeout(function () { document.getElementById("sliderRange").value = window.scene._nav.getZoomFactor(); },1000);
      }
      let finalButtonArray = buttonArray.filter(item => !skipNextPreviousPortArrId.includes(item));
      var nextButton;
      var selectedButtonIndex = finalButtonArray.findIndex(element => element === window.checkedButton)
      if (!window.AnimComplated) {
         return
      }
      if (window.checkedButton === 'onResetMode' || window.checkedButton === '') {
         nextButton = finalButtonArray[0];

      } else {
         nextButton = finalButtonArray[selectedButtonIndex + 1];
      }
      if (nextButton === undefined) { nextButton = finalButtonArray[0] }

      let result = buttonArrayObjectList.find(object => object.id === nextButton);
      //  console.log(result)
      if (nextButton === undefined) { nextButton = buttonArray[0] }
      if (window.selectedButtonType !== result['type']) {

         expandMenu(`accordion_${result['type']}`);
      }
      window.currID = result['id'];
      window.execute_all(result);
      setMenuActive(result['id'],result['type']);
      return false;

   }


   const onReset = () => {
      var center = [0, 0, 0];
      window.hidePopUp();
      window.scene._nav.SetRotationCenter(center);
      window.updateSlider();
      if (!window.AnimComplated) {
         return;
      }
      let nextButton;
      if (window.checkedButton === 'onResetMode' || window.checkedButton === '' || window.checkedButton === undefined) {
         window.scene.applySequence(window[window.config.resetSequence]);
      }
      else if (window.checkedButton === 'productView') {
         window.scene.applySequence(window[window.config.resetSequence]);
      }
      else if (window.checkedButton === 'features') {
         nextButton = 'FunctionMode'
      }
      else {
         nextButton = window.checkedButton;
      }
      // window.currID = "reset";
      let result = buttonArrayObjectList.find(object => object.id === nextButton);
      if (window.checkedButton !== 'onResetMode' || window.checkedButton !== '') {
         if (result !== undefined) {
            expandMenu(`accordion_${result['type']}`);
         }
      }
      if (result !== undefined) {
         window.execute_all(result);
         setMenuActive(result['id'], result['type']);
      }
   }

   const expandMenu = (menuId) => {
      if (document.querySelector('.menu.active') != null) {
         document.querySelector('.menu.active').classList.remove('active');
         var accordionContentAll = document.querySelectorAll('.accordionContent');

         for (var i = 0; i <= accordionContentAll.length - 1; i++) {
            accordionContentAll[i].style.height = '0px';
         }
      }

      var accordionContent = document.getElementById(menuId).nextSibling.firstChild;
      if (accordionContent != null) {

         document.getElementById(menuId).classList.add('active')

         document.getElementById(menuId).nextSibling.style.height = accordionContent.offsetHeight + 'px';
      }

   }
   const howToUseMobClick = () => {
      document.getElementById('howToUSE').style.display = "block";
      document.getElementById('howTousePopup').style.display = "block";
      document.getElementsByClassName('HowToUseHeader')[0].style.backgroundColor = "#0076CE";
      document.getElementsByClassName('HowToUseHeader')[0].style.color = "#FFFFFF";
      document.getElementById('howToUSE').style.zIndex = "12";
      document.getElementById('howTousePopup').style.zIndex = "2";
   }
   const [orentation,setOrentation] = useState(window.innerHeight > window.innerWidth ? 0 : 90)


   const arbuttonName = ((navigator.userAgent.indexOf("iPhone") != -1) || (navigator.userAgent.indexOf('iPad') != -1) || (navigator.userAgent.indexOf('iPod') != -1) || (navigator.userAgent == "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.1 Safari/605.1.15") || window.detectIpadDevice()) || (navigator.userAgent.match(/Mac/) && navigator.maxTouchPoints && navigator.maxTouchPoints > 2 && (navigator.userAgent.indexOf("iPhone") == -1)) ? 'btnXR-iphone' : 'btnXR';

   const TowerClick = (menuData) => {
      window.execute_all(menuData[0].items[0]);
   }

   //This code is for how to use component resize issue
   const CanvasResizeFunction = () => {
      if (window.innerHeight > window.innerWidth) {
         setOrentation(0)
      } else if (window.innerWidth > window.innerHeight) {
         setOrentation(90)
      } else {
         setOrentation((item) => {
            return item;
         })
      }


   }
   window.addEventListener('resize',CanvasResizeFunction)
   // console.log(menuList,'menulist-----------')
   const { howToUSE,ReduceTransitions,onScreenControls,hovertext,QR,arMob } = { ...uiDataList.ui }
 let hotspotData = getHotspotInfo(menuList);
   // console.log(hotspotData,'hotspotData-----------');
   function getHotspotInfo (obj) {
      let hotspotObj = {};
      obj.forEach(mainMenu => {
         // console.log('getHotspotInfo',mainMenu)
         // console.log('getHotspotInfo', mainMenu.hasOwnProperty("hotspotInfo"));
         if(mainMenu.hasOwnProperty("hotspotInfo")) hotspotObj[mainMenu.id] = mainMenu.hotspotInfo;
      });

      return hotspotObj;
   }
   return (
      <>
         <div className='leftMenuWrapper' id='leftMenuWrapper'>
            <div id='mainMenu' className='menuContainer expanded'>
               <div className='portraitButton' id={arbuttonName} style={arbuttonName === 'btnXR' ? { 'display': 'block' } : {}}>
                  <span className='portraitButtonText'>{arMob ?? `See ${myJson.ProjectTitle} in your space`}</span>
               </div>
               <div className={`howToUseMob `} id="howToUseMob" onClick={howToUseMobClick} >
                  <span className='portraitButtonText'>{howToUSE ?? "How To Use"}</span>
               </div>

               <div id="howToUseMenu" tabIndex="-1" className='menu noDropDown HowToUseHeader' onClick={data1.method2} onKeyDown={(e) => {
                  if (e.key !== 'Enter') {
                     return
                  } howToUSEClick()
               }}>
                  <div className='icon howtouse'> </div>
                  <div className='text'>{howToUSE ?? "How To Use"}</div>
               </div>
               {orentation === 0 ? <Howtousenew data={uiDataList.ui} /> : <HowToUse data={uiDataList.ui} closeHandle={closeHandleMenu} />}
               <div className='accordionContainer'>
                  {
                     menuList.map((list) => {
                        // console.log(list,'list----')
                        return (
                           <React.Fragment key={list.id}>
                              {list.id === 'btnXR-ipad' && window.isipad && orentation === 90 ?
                                 <div id={`btnXR-ipad`} tabIndex="-1" className='menu' key={list.id} >
                                    <div className={`icon ${list.id}`} ></div>
                                    <div className='text'>{list.title} {list.title}</div>
                                 </div> : list.id !== 'btnXR-ipad' && <div id={`accordion_${list.id}`} tabIndex="-1" className='menu' onClick={data1.method} onKeyDown={(e) => {
                                    if (e.key !== 'Enter') {
                                       return
                                    } accordionMenu(e)
                                 }}>
                                    <>
                                       <div className={`icon ${list.id}`} style={{ backgroundImage: `url('${list.icon}')` }}></div>
                                       <div className={`mob_icon mob_icon_${list.id}`}></div>
                                       <div className='text'>{(!window.mob && window.innerWidth > window.innerHeight) && orentation === 90 ? list.title : list.mobileTitle}</div>
                                       <div className='dds__side-nav__group__chevron'><svg viewBox="0 0 32 32" className="dds__side-nav__group__chevron" aria-hidden="true" focusable="false"><path d="M30.48 7.24l-14.48 14.48-14.48-14.48-1.52 1.52 16 16 16-16z"></path></svg></div>
                                    </>
                                 </div>
                              }
                              {list.items && list.items.menuVisibility !== "hide" && <SubmenuList subMenuList={list.items} orentation={orentation} handleMenuClick={handleMenuClick} />}
                           </React.Fragment>
                        )
                     })

                  }
               </div>
               <div id="menuFooter">
                  {myJson.QRSupport && <div id="qrCode">
                     <img src='images/qrcode.svg' /> <br />
                     <span className='text'>{QR ?? "Scan QR code with your mobile device to view the product in your space"}</span>
                  </div>
                  }
                  <div id="animation">
                     <span>{ReduceTransitions ?? "Reduce Transitions "}</span>
                     <label className="switch" tabIndex="1" id="animswtich" onKeyPress={handleTransitionskeyPress} >
                        <input tabIndex="-1" className="tabIndexStyle" name='animationOnOff' id="animSwitchValue" type="checkbox" onChange={handleTransitions} defaultChecked={true} />
                        <span className="tabIndexStyle slider round" ></span>
                        <span className="onOff"></span>
                     </label>
                  </div>
                  {ReactDOM.createPortal(
                     <div id="onScreenControl" className='tooltip'>
                        <span className=''>{onScreenControls ?? "On-Screen Controls"}
                           <span className="tooltiptext">{hovertext ?? "Click to toggle controls on/off"}</span>
                        </span>
                        <label className="switch" tabIndex="-1" id="onScreenControls" onKeyPress={conScreenControlHandlerkeyPress}>
                           <input tabIndex="-1" className="tabIndexStyle" name='animationOnOff' id="onScreenControlsValue" type="checkbox" onChange={conScreenControlHandler} />
                           <span className="tabIndexStyle slider round" ></span>
                           <span className="onOff"></span>
                        </label>
                     </div>,document.getElementById('onScreenControlContainer'))}
               </div>
               <button className='expandColapsBtn' onClick={menuExpandCollaps}></button>
            </div>
                        <Hotspots menuList={menuList} handleMenuClick={handleMenuClick} hotspotData={hotspotData}></Hotspots>

            <FooterControl data={uiDataList.ui} onPrevious={onPreviousMode} onNext={onNextMode} onReset={onReset} closeHandle={closeHandleMenu} />
         </div>
      </>
   );
}

export default Menu;