// =========================
// THREE.JS ROTATING LOGO CUBE
// =========================

function createLogoTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#14141c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#00aaff";
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

    ctx.fillStyle = "#00aaff";
    ctx.font = "bold 140px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", canvas.width / 2, canvas.height / 2 + 10);

    return new THREE.CanvasTexture(canvas);
}

const logoTexture = createLogoTexture();
const cubeContainer = document.querySelector("#cube-container");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    50,
    cubeContainer.clientWidth / cubeContainer.clientHeight,
    0.1,
    1000
);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(cubeContainer.clientWidth, cubeContainer.clientHeight);
cubeContainer.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshBasicMaterial({ map: logoTexture });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const wireframe = new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry),
    new THREE.LineBasicMaterial({ color: 0x00aaff })
);
cube.add(wireframe);

function animate() {
    requestAnimationFrame(animate);

    cube.rotation.x += 0.006;
    cube.rotation.y += 0.01;

    renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", function () {
    const width = cubeContainer.clientWidth;
    const height = cubeContainer.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
});