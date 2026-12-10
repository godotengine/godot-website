import{ReleaseBanner}from"./js/three_banner.js";import{MakeGradientMat}from"./js/gradient_quad_mat.js";import{mapRange,clamp}from"./js/math_util.js";import*as THREE from"./js/three/three.module.min.js";let banner=new ReleaseBanner("#three-container","#three-canvas",{stencil:!0}),scrollPercent=0,mouseLerped=banner.mouse.clone(),rightSceneRoot=0[0],gradientMat=MakeGradientMat("#49a7ff"),sphereGradientMat=new THREE.ShaderMaterial({transparent:!0,uniforms:{color:{value:new THREE.Color("rgba(73, 255, 158, 1)")}},vertexShader:`
    varying vec2 vUv;

    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    }
  `,fragmentShader:`
    uniform vec3 color;

    varying vec2 vUv;
    
    void main() {
      
      gl_FragColor = vec4(color,  round(1.0 - length(vUv.xy - vec2(0.5))) * (1.0 - (vUv.y - 0.5) * 2.0) * 0.2);
    }
  `}),screenLightsMat=new THREE.ShaderMaterial({transparent:!0,uniforms:{color:{value:new THREE.Color("#49a7ff")},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;

        void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        }
    `,fragmentShader:`
        uniform vec3 color;
        uniform float uTime;

        varying vec2 vUv;
        
        void main() {
        
        float wave = sin(vUv.x * 20.0 + uTime * 0.001);
        wave = (1.0 + wave) * 0.5;

        gl_FragColor = vec4(color, vUv.y * 0.6 * wave);
        }
    `}),gridMat=new THREE.ShaderMaterial({transparent:!0,side:THREE.DoubleSide,uniforms:{color:{value:new THREE.Color("#ffffff")},gridSampler:{type:"t",value:null}},vertexShader:`
        varying vec2 vUv;

        void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
        }
    `,fragmentShader:`
        uniform vec3 color;
        uniform sampler2D gridSampler;        
        varying vec2 vUv;
        
        void main() {

        gl_FragColor = vec4(color, texture2D(gridSampler, vUv * 5.0).x * (1.0 - length(vUv.xy - vec2(0.5)) * 2.0) * 0.25);
        }
    `});(new THREE.TextureLoader).load(import.meta.resolve("./assets/3d_grid.png"),e=>{e.wrapS=THREE.RepeatWrapping,e.wrapT=THREE.RepeatWrapping,e.minFilter=THREE.NearestFilter,e.magFilter=THREE.NearestFilter,gridMat.uniforms.gridSampler.value=e,gridMat.needsUpdate=!0});const stencilMat=new THREE.MeshPhongMaterial({color:"white"});stencilMat.depthWrite=!1,stencilMat.stencilWrite=!0,stencilMat.stencilRef=1,stencilMat.stencilFunc=THREE.AlwaysStencilFunc,stencilMat.stencilZPass=THREE.ReplaceStencilOp;const ambientLight=new THREE.AmbientLight(16777215,1.6);banner.scene.add(ambientLight);const directionalLight=new THREE.DirectionalLight(16777215,8.5);directionalLight.position.set(-.5,1,1),directionalLight.target.position.set(0,0,0),banner.scene.add(directionalLight),banner.scene.add(directionalLight.target);const backLight=new THREE.DirectionalLight(11920383,4);backLight.position.set(.5,-.5,-1),backLight.target.position.set(0,0,0),banner.scene.add(backLight),banner.scene.add(backLight.target);function updateComposition(){if(banner.viewSize.x==0&&banner.viewSize.y==0)return;let e=banner.viewSize.x/banner.viewSize.y;rightSceneRoot&&(rightSceneRoot.position.x=mapRange(clamp(e,.5,1.5),.5,1.5,2.5,5),rightSceneRoot.position.y=mapRange(clamp(e,.5,1.5),.5,1.5,-1.5,0)),banner.sceneCamera.fov=mapRange(clamp(e,.5,1.5),.5,1.5,35,25),banner.sceneCamera.updateProjectionMatrix()}banner.process=function(e){this.sceneCamera&&(mouseLerped.lerp(this.mouse,10*e),this.sceneCamera.position.x=(mouseLerped.x-.5)*.5,this.sceneCamera.position.y=-(mouseLerped.y-.5)*.25-scrollPercent*1.5)},banner.loadScene("../assets/three_banner_4.6.glb"),banner.events.addEventListener("ready",()=>{banner.scene.traverse(e=>{e.name=="RightSceneRoot"&&(rightSceneRoot=e),e.name.includes("Plane")&&(e.material=gradientMat),e.name.includes("GradientSphere")&&(e.material=sphereGradientMat),e.name.includes("ScreenLights")&&(e.material=screenLightsMat),e.name.includes("MaskGrid")&&(e.material=gridMat),e.name.includes("Stencil")&&(e.material=stencilMat),e.name.includes("Mask")&&(e.material.stencilWrite=!0,e.material.stencilRef=1,e.material.stencilFunc=THREE.EqualStencilFunc)}),updateComposition()}),banner.events.addEventListener("resized",updateComposition),banner.events.addEventListener("visibilityChanged",e=>{e.visible&&(updateComposition(),mouseLerped=banner.mouse.clone())}),window.addEventListener("scroll",e=>{scrollPercent=clamp(window.scrollY/banner.viewSize.y,0,1)})