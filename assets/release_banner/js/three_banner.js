import * as THREE from "./three/three.module.min.js";
import { GLTFLoader } from "./three/GLTFLoader.js";

export class ReleaseBanner{
    constructor(container_id, canvas_id, options = {}){
        this.container = document.querySelector(container_id);
        this.canvas = document.querySelector(canvas_id);
        this.scene = new THREE.Scene();

        this.renderer = new THREE.WebGLRenderer({antialias: true, canvas: this.canvas, ...options});
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;

        this.timer = new THREE.Timer();
        this.timer.connect( document );

        this.sceneCamera = null;

        this.viewSize = {x: 0.0, y: 0.0};

        this.mouse = new THREE.Vector2( 0.5, 0.5 );

        this.observer = new IntersectionObserver(this.IntersectionObserverCallback.bind(this), {
            rootMargin: "0px",
            scrollMargin: "0px",
            threshold: 0.0,
        });
        this.observer.observe(this.container);

        this.events = new THREE.EventDispatcher();

        this.onResize = this.checkForResize.bind(this);
        this.onPointerMove = this._onPointerMove.bind(this);

        window.addEventListener("resize", this.onResize);
        window.addEventListener("pointermove", this.onPointerMove);

        this.loadingManager = new THREE.LoadingManager()
        this.loadingManager.onLoad = () => {
            this.checkForResize();
            if (this.viewSize.x > 0 && this.viewSize.y > 0) {
                this.resizeRenderer(this.viewSize.x, this.viewSize.y)
            }
            this.container.classList.add("loaded");
            this.events.dispatchEvent({ type: "ready" });
        };

    }

    checkForResize(){
        const pixelRatio = window.devicePixelRatio;
        let width  = Math.floor( this.container.clientWidth  * pixelRatio );
        let height = Math.floor( this.container.clientHeight * pixelRatio );

        const maxPixelCount= 3840*2160;
        const pixelCount = width * height;
        const renderScale = pixelCount > maxPixelCount ? Math.sqrt(maxPixelCount / pixelCount) : 1;

        this.viewSize.x = Math.floor(width * renderScale);
        this.viewSize.y = Math.floor(height * renderScale);

        const needResize = (
            this.canvas.width !== this.viewSize.x 
            || 
            this.canvas.height !== this.viewSize.y
        );

        if(needResize) this.resizeRenderer(this.viewSize.x, this.viewSize.y);
    }

    resizeRenderer(width, height){
        this.renderer.setSize( width, height, false);
        if (this.sceneCamera){
            this.sceneCamera.aspect = width / height;
            this.sceneCamera.updateProjectionMatrix();
        }
        this.events.dispatchEvent({ type: "resized" });
    }

    _onPointerMove(event) {
        if (event.buttons != 0) return;
        this.mouse.x = event.clientX / window.innerWidth;
        this.mouse.y = event.clientY / window.innerHeight;        
    }

    IntersectionObserverCallback(entries, observer){
        entries.forEach((entry)=>{
            if(entry.target != this.container) return;
            this.events.dispatchEvent({ type: "visibilityChanged", visible: entry.isIntersecting});
            if(entry.isIntersecting){
                this.play();
            }else{
                this.stop();
            }
        });
    }

    play(){
        this.renderer.setAnimationLoop(this.animate);
    }

    stop(){
        this.renderer.setAnimationLoop(null);
    }

    animate = (timestamp) => {
        this.timer.update(timestamp);
        const delta = this.timer.getDelta();
        if ( this.sceneCamera ) this.renderer.render( this.scene, this.sceneCamera );
        if ( this.mixer ) this.mixer.update( delta );
        this.process(delta);
    }

    process(delta){

    }

    loadScene(GLBScenePath){
        const loader = new GLTFLoader(this.loadingManager);
        loader.load(import.meta.resolve(GLBScenePath), glb => {
            this.scene.add(glb.scene);

            glb.scene.traverse((child) => {
                if (child instanceof THREE.Camera) {
                    this.sceneCamera = child;
                }
            });
    
            this.mixer = new THREE.AnimationMixer( glb.scene );
            const clip = THREE.AnimationClip.findByName( glb.animations, 'Scene' );
            const action = this.mixer.clipAction( clip );
            action.play();

        });
    }

    dispose() {
        this.stop();
        this.timer.disconnect();
        this.observer.disconnect();
        window.removeEventListener("resize", this.onResize);
        window.removeEventListener("pointermove", this.onPointerMove);
        this.renderer.dispose();
    }
}