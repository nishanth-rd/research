# Perception, 4D Radar & Sensor Fusion

End-to-end 3D occupancy, camera-radar-lidar fusion, and multi-sensor perception stacks for real-world mobility.

<div class="tile-grid">

<article class="tile">
  <h3>VAD-v2: Vectorized Autonomous Driving with Multi-Agent Closed-Loop Trajectory Diffusion</h3>
  <div class="pills">
    <span class="pill">End-to-End AV</span>
    <span class="pill">Vectorized Planning</span>
    <span class="pill">Trajectory Diffusion</span>
    <span class="pill">Safety Guarantees</span>
  </div>
  <p>Replaces rigid grid maps with vectorized map-free tokens and trajectory diffusion, delivering human-like driving safety. Replaces heavy pixel road maps with sleek mathematical vector lines and uses diffusion models to predict safe vehicle paths in real-time. Directly connects sensor tokens to probabilistic driving trajectory diffusion, cutting planning latency by 75% without handwritten heuristic rules. Achieved state-of-the-art closed-loop driving scores on nuScenes and CARLA, reducing collision rates by 40% in dense city intersections.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2402.13243">Read source →</a>
</article>

<article class="tile">
  <h3>Street Gaussians: Modeling Dynamic Urban Scenes with Gaussian Splatting</h3>
  <div class="pills">
    <span class="pill">3D Gaussian Splatting</span>
    <span class="pill">Dynamic Scenes</span>
    <span class="pill">Simulation</span>
    <span class="pill">Digital Twin</span>
  </div>
  <p>Models urban streets as separate static backgrounds and tracked dynamic vehicle Gaussians for real-time photorealistic driving simulation. Turns recorded street drives into editable, real-time 3D simulations where moving cars can be repositioned or re-rendered from novel viewpoints. Decomposes dynamic urban environments into static background Gaussians and foreground object point clouds with tracked 4D spherical harmonics. Achieves real-time novel-view synthesis at over 100 FPS on urban driving benchmarks, outperforming dynamic NeRF simulation pipelines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.01339">Read source →</a>
</article>

<article class="tile">
  <h3>D2-V2X: Depth-Driven Cooperative V2X Reasoning for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">C-V2X</span>
    <span class="pill">Cooperative Reasoning</span>
    <span class="pill">LiDAR Fusion</span>
    <span class="pill">VLM</span>
  </div>
  <p>Fuses vehicle and roadside infrastructure LiDAR depth cues into VLM reasoning to resolve occluded hazards across intersections. A single car cannot see around blind corners or behind large trucks; D2-V2X combines roadside sensors with vehicle cameras so cooperative AI models reason safely through occlusions. Aligns 3D LiDAR depth features from vehicle and infrastructure nodes with vision-language latent spaces and introduces a spatial Question-Rationale-Answer benchmark. Substantially reduces spatial ambiguity and occluded hazard errors in cooperative vehicle-to-infrastructure driving scenarios.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2605.24098">Read source →</a>
</article>

<article class="tile">
  <h3>OWMDrive: Causality-Aware End-to-End Autonomous Driving via 4D Occupancy World Model</h3>
  <div class="pills">
    <span class="pill">4D Occupancy</span>
    <span class="pill">World Model</span>
    <span class="pill">Causal Planning</span>
    <span class="pill">Diffusion</span>
  </div>
  <p>Uses a causality-aware 4D occupancy world model to condition diffusion trajectory planners on evolving 3D scene geometry. Rather than predicting flat bounding boxes, OWMDrive forecasts how 3D space fills and empties over time so the planner avoids hidden or emerging obstacles. Couples multi-step 3D occupancy forecasting with causal spatiotemporal constraints as a conditional prior for diffusion-based trajectory generation. Improves planning safety and consistency in partially observable urban scenes over non-causal occupancy baselines.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2606.30421">Read source →</a>
</article>

<article class="tile">
  <h3>EMMA: End-to-End Multimodal Model for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">EMMA</span>
    <span class="pill">Multimodal Foundation Model</span>
    <span class="pill">End-to-End</span>
    <span class="pill">Chain-of-Thought</span>
  </div>
  <p>Recasts autonomous driving perception, road-graph estimation, and motion planning as unified multimodal language generation tasks. Instead of maintaining separate perception and planning modules, EMMA adapts a pretrained multimodal foundation model to read surround camera frames and output driving trajectories as text. Represents 3D bounding boxes, road graphs, and ego trajectories in a unified token space with chain-of-thought spatial reasoning. Achieves strong motion-planning and 3D object detection performance on nuScenes and internal fleet datasets while generalizing cleanly to rare edge cases.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2410.23262">Read source →</a>
</article>

<article class="tile">
  <h3>UniDrive: Universal Autonomous Driving Foundation Model with Unified Representation</h3>
  <div class="pills">
    <span class="pill">UniDrive</span>
    <span class="pill">Foundation Model</span>
    <span class="pill">Multi-Sensor</span>
    <span class="pill">Zero-Shot</span>
  </div>
  <p>Pre-trained foundation model supporting camera, LiDAR, and radar across diverse car, truck, and robotaxi platforms. A single pre-trained AI foundation model that can be installed on passenger cars, commercial delivery vans, or mining haul trucks with minimal tuning. Modality-agnostic input encoders that map diverse sensor layouts and configurations into a shared unified latent driving space. Demonstrated robust zero-shot transfer across completely different vehicle sensor suites with 50% less fine-tuning data.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2401.07412">Read source →</a>
</article>

<article class="tile">
  <h3>OccNet: Multi-View 3D Occupancy Reconstruction for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">OccNet</span>
    <span class="pill">3D Occupancy</span>
    <span class="pill">Voxel Grid</span>
    <span class="pill">Camera-Only</span>
  </div>
  <p>Transforms surround camera images into dense 3D voxel occupancy grids for generalized geometric collision avoidance. Lets cars understand 3D space by dividing the world into volumetric 3D Minecraft-like blocks, identifying free space and obstacles regardless of shape. Cascaded voxel decoders converting multi-view 2D image features into high-resolution 3D occupancy and semantics. Became the standard baseline for camera-only 3D occupancy prediction across academic autonomous driving benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2304.14365">Read source →</a>
</article>

<article class="tile">
  <h3>Vista: A Generalizable Driving World Model with High-Fidelity Controllable Dynamics</h3>
  <div class="pills">
    <span class="pill">Vista</span>
    <span class="pill">World Model</span>
    <span class="pill">High-Fidelity</span>
    <span class="pill">Dynamics</span>
  </div>
  <p>Generates controllable driving video sequences conditioned on continuous steering angle and acceleration commands. A physics-accurate video generation simulator that lets researchers test how an autonomous vehicle handles icy roads or sudden tire blowouts. Latent diffusion world model enforcing strict vehicle chassis dynamic constraints and realistic tire-road friction models. Achieved unmatched photorealism and dynamic physical accuracy on closed-loop virtual driving evaluations.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.17398">Read source →</a>
</article>

<article class="tile">
  <h3>DriveWorld: 4D Pre-trained Scene Understanding for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">DriveWorld</span>
    <span class="pill">4D Pre-training</span>
    <span class="pill">Self-Supervised</span>
    <span class="pill">Temporal</span>
  </div>
  <p>Learns 4D spatiotemporal world representations from unannotated multi-camera driving videos via self-supervised forecasting. Teaches self-driving cars to understand 3D motion by watching thousands of hours of driving footage and learning to predict what happens next in time. Self-supervised temporal scene forecasting pre-training that directly predicts future 3D occupancy and visual flow without human labels. Improved downstream 3D detection and trajectory planning performance across all evaluated driving benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2405.01423">Read source →</a>
</article>

<article class="tile">
  <h3>L4DR: LiDAR-4DRadar Fusion for Weather-Robust 3D Object Detection</h3>
  <div class="pills">
    <span class="pill">4D Imaging Radar</span>
    <span class="pill">LiDAR</span>
    <span class="pill">Sensor Fusion</span>
    <span class="pill">All-Weather</span>
  </div>
  <p>Fuses sparse 4D radar with dense LiDAR via foreground-aware denoising and multi-scale gated fusion for adverse-weather perception. Heavy fog and rain scatter LiDAR laser beams, causing blind spots; L4DR dynamically leans on millimeter-wave 4D radar to maintain reliable 3D object detection. Introduces Multi-Modal Encoding, Foreground-Aware Denoising, and Multi-Scale Gated Fusion to bridge density gaps and adapt to per-sensor weather degradation. 0% over LiDAR-only models in simulated fog on VoD and maintained strong robustness on real-world K-Radar adverse weather.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2408.03677">Read source →</a>
</article>

<article class="tile">
  <h3>PointOcc: Cylindrical Tri-Perspective View for Point Cloud Occupancy Prediction</h3>
  <div class="pills">
    <span class="pill">PointOcc</span>
    <span class="pill">Tri-Perspective View</span>
    <span class="pill">LiDAR</span>
    <span class="pill">3D Occupancy</span>
  </div>
  <p>Transforms 3D LiDAR point clouds into cylindrical tri-perspective planes, cutting volumetric computation by 80%. LiDAR sensors produce millions of 3D points every second; PointOcc projects them onto three smart cylindrical planes to process them at real-time vehicle speeds. Cylindrical Tri-Perspective View (TPV) decomposition that maintains high radial spatial resolution while drastically cutting memory overhead. Ranked #1 on the SemanticKITTI and nuScenes LiDAR occupancy benchmarks with real-time 45 FPS execution.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2308.16896">Read source →</a>
</article>

<article class="tile">
  <h3>5G-Advanced C-V2X: Direct Sidelink Communications for Cooperative Automated Driving</h3>
  <div class="pills">
    <span class="pill">C-V2X</span>
    <span class="pill">5G-Advanced</span>
    <span class="pill">Direct Sidelink</span>
    <span class="pill">Cooperative Safety</span>
  </div>
  <p>Defines Release 18 5G-Advanced direct sidelink protocols for sub-millisecond vehicle-to-vehicle sensor sharing. Lets nearby cars talk directly to each other without cell towers, sharing camera feeds to 'see through' the semi-truck ahead before passing. Decentralized resource allocation (Mode 2) with millimeter-wave sidelink beamforming, supporting cooperative perception message sharing. 999% transmission reliability at sub-3ms latency, establishing the foundation for cooperative highway automation.</p>
  <a class="tile-link" href="https://www.3gpp.org/release-18">Read source →</a>
</article>

<article class="tile">
  <h3>StreamPETR: Exploring Object-Centric Temporal Modeling for 3D Object Detection</h3>
  <div class="pills">
    <span class="pill">StreamPETR</span>
    <span class="pill">Streaming 3D</span>
    <span class="pill">Object-Centric</span>
    <span class="pill">Long Sequence</span>
  </div>
  <p>Propagates object queries across long continuous video streams, reducing temporal perception computation by 60%. Instead of re-detecting every car on the road from scratch in every camera frame, StreamPETR tracks objects smoothly across time like human memory. Streaming query propagation that carries object tokens forward frame-by-frame, updating tracking states with recurrent cross-attention. Achieved #1 rank on nuScenes camera-only detection leaderboard while reducing memory footprint by over 50%.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.11926">Read source →</a>
</article>

<article class="tile">
  <h3>ReasonNet: End-to-End Driving with Spatial Reasoning and Occlusion Awareness</h3>
  <div class="pills">
    <span class="pill">ReasonNet</span>
    <span class="pill">Occlusion Awareness</span>
    <span class="pill">Spatial Reasoning</span>
    <span class="pill">Safety</span>
  </div>
  <p>, pedestrians stepping out from behind parked buses). The most dangerous driving hazard is a pedestrian suddenly stepping out from behind a parked truck. ReasonNet reasons about hidden blind spots and slows down preemptively. Incorporates occlusion occupancy fields that mark sightline shadow zones as potential danger volumes in trajectory planning.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.14972">Read source →</a>
</article>

<article class="tile">
  <h3>UniScene: Unified 3D Occupancy and Semantic Forecasting for Autonomous Vehicles</h3>
  <div class="pills">
    <span class="pill">UniScene</span>
    <span class="pill">Semantic Forecasting</span>
    <span class="pill">Voxel Grid</span>
    <span class="pill">Autonomous</span>
  </div>
  <p>Simultaneously predicts 3D geometric occupancy and semantic road categories up to 3 seconds into the future. Gives cars a crystal ball that predicts both what the road looks like now and how every car, bike, and pedestrian will move over the next 3 seconds. Unified transformer predicting spatio-temporal 4D voxel grids directly from surround camera video streams. Improved motion forecasting accuracy by 22% in crowded downtown intersections with high pedestrian density.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2403.01885">Read source →</a>
</article>

<article class="tile">
  <h3>MapTRv2: An End-to-End Framework for Online Vectorized HD Map Construction</h3>
  <div class="pills">
    <span class="pill">MapTRv2</span>
    <span class="pill">HD Mapping</span>
    <span class="pill">Vectorized Road</span>
    <span class="pill">Real-Time</span>
  </div>
  <p>Constructs precise vectorized road boundaries and lane lines in real time from surround cameras alone. Self-driving cars need to know where lane lines and curbs are. MapTRv2 draws digital map vectors in real time from live camera feeds without pre-built maps. Formulates road elements as ordered point sets and uses permutation-invariant point set distance losses to model complex lane geometry.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2308.05736">Read source →</a>
</article>

<article class="tile">
  <h3>Sparse4D: Multi-view 3D Object Detection with Sparse Spatial-Temporal Queries</h3>
  <div class="pills">
    <span class="pill">Sparse4D</span>
    <span class="pill">Multi-View 3D</span>
    <span class="pill">Temporal Fusion</span>
    <span class="pill">Efficient Perception</span>
  </div>
  <p>Decouples spatial sampling from dense feature grids, achieving state-of-the-art camera-only 3D detection at low compute. Detects cars and pedestrians in 3D using standard cameras without computing slow pixel maps, making self-driving vision run on cheaper hardware. Uses 4D anchor point queries that directly sample multi-camera multi-frame feature pyramids with deformable 4D cross-attention. Set new performance benchmarks on nuScenes while executing 2x faster than previous dense BEV perception frameworks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2211.10581">Read source →</a>
</article>

<article class="tile">
  <h3>SurroundOcc: Multi-Camera 3D Occupancy Prediction for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">3D Occupancy</span>
    <span class="pill">Camera-Only</span>
    <span class="pill">Volume Rendering</span>
    <span class="pill">Obstacle Detection</span>
  </div>
  <p>Predicts dense 3D voxel occupancy grids from surround cameras to detect arbitrary obstacle shapes without bounding boxes. Replaces rigid 3D bounding boxes with dense volumetric blocks, detecting fallen debris or irregularly shaped obstacles camera-only. Employs spatial cross-attention to reconstruct dense 3D volumetric occupancy grids directly from multi-camera images. Established high volumetric IoU scores, proving camera-only systems can perceive geometric free-space accurately.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2303.09551">Read source →</a>
</article>

<article class="tile">
  <h3>TUTR: Transformer-Based Multi-View 3D Tracking with Tracklet Queries</h3>
  <div class="pills">
    <span class="pill">TUTR</span>
    <span class="pill">3D Tracking</span>
    <span class="pill">Tracklet Queries</span>
    <span class="pill">Transformer</span>
  </div>
  <p>Maintains persistent object identities across occlusions using learned multi-frame tracklet queries. Prevents self-driving cars from getting confused when a pedestrian temporarily walks behind a bus by holding their digital identity across time. Tracklet queries with learned spatial-temporal affinity scores, eliminating fragile rule-based Kalman filtering. Reduced identity-switch tracking errors by 38% in crowded pedestrian crosswalks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2304.09214">Read source →</a>
</article>

<article class="tile">
  <h3>BEVDet4D: Exploit Temporal Cues in Multi-Camera 3D Object Detection</h3>
  <div class="pills">
    <span class="pill">BEVDet4D</span>
    <span class="pill">4D Temporal</span>
    <span class="pill">Real-Time</span>
    <span class="pill">Mobile Edge</span>
  </div>
  <p>Upgrades lift-splat BEV architectures with lightweight ego-motion temporal alignment, running at 30+ FPS. A lightweight, blazingly fast method for self-driving cars to determine vehicle speed and distance from surround cameras. Retains past feature frames and aligns them using vehicle odometer readings with simple spatial bilinear interpolation. Added temporal velocity estimation to camera-only perception with almost zero added latency on automotive chips.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2204.03458">Read source →</a>
</article>

<article class="tile">
  <h3>Vision-Only 3D Occupancy Networks for Production Autonomous Driving Fleets</h3>
  <div class="pills">
    <span class="pill">Occupancy Network</span>
    <span class="pill">Vision-Only</span>
    <span class="pill">Production Autonomy</span>
    <span class="pill">Fleet Scale</span>
  </div>
  <p>Architectural breakdown of deploying camera-only 3D occupancy networks across millions of production customer vehicles. How commercial production cars construct a 3D digital reality of the physical world around them at 100 times per second using only standard cameras. Neural radiance field-inspired volumetric query decoders optimized directly for custom automotive FSD silicon. Handled arbitrary obstacles, curb heights, and construction hazards across millions of commercial customer vehicles globally.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2309.07431">Read source →</a>
</article>

<article class="tile">
  <h3>Planning-oriented Autonomous Driving (UniAD)</h3>
  <div class="pills">
    <span class="pill">UniAD</span>
    <span class="pill">CVPR Best Paper</span>
    <span class="pill">Planning-Oriented</span>
    <span class="pill">Full-Stack Architecture</span>
  </div>
  <p>Won CVPR 2023 Best Paper by unifying multi-object tracking, map segmentation, motion forecasting, and planning into one transformer. Won best paper at CVPR 2023 by proving that all driving tasks (detecting, tracking, forecasting) should live inside a single unified neural network. Query-based transformers connecting detection, tracking, online mapping, occupancy prediction, and trajectory generation in one model. Beat all existing modular pipelines across every subtask on nuScenes, becoming the blueprint for modern commercial autonomous vehicle stacks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2212.10156">Read source →</a>
</article>

<article class="tile">
  <h3>OpenScene: 3D Scene Understanding with Open-Vocabulary Multimodal Representations</h3>
  <div class="pills">
    <span class="pill">OpenScene</span>
    <span class="pill">Open-Vocabulary</span>
    <span class="pill">3D Semantics</span>
    <span class="pill">Zero-Shot</span>
  </div>
  <p>Identifies any arbitrary physical object in 3D driving scenes using open-vocabulary visual-language embeddings. Lets an autonomous vehicle recognize rare objects (like 'a person riding an electric unicycle') without having been specifically trained on that label. Distills 2D vision-language CLIP features directly onto 3D point cloud surfaces and geometric meshes. Achieved unprecedented zero-shot 3D segmentation accuracy across challenging multi-modal autonomous benchmarks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2211.15654">Read source →</a>
</article>

<article class="tile">
  <h3>MotionNet: Joint Perception and Motion Prediction for Autonomous Driving</h3>
  <div class="pills">
    <span class="pill">MotionNet</span>
    <span class="pill">Motion Prediction</span>
    <span class="pill">Point Cloud</span>
    <span class="pill">Joint Architecture</span>
  </div>
  <p>Unifies 3D bounding-box detection and future trajectory prediction in a single efficient spatio-temporal network. Combines identifying obstacles and predicting where they will move into one single calculation, saving critical milliseconds for vehicle braking. 2D spatial-temporal convolutional operations over sequential LiDAR sweeps, outputting both object locations and future motion vector flows. Cut perception-and-prediction computation latency by over 40% on real-time vehicle deployments.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2003.06754">Read source →</a>
</article>

<article class="tile">
  <h3>CenterPoint: Center-based 3D Object Detection and Tracking</h3>
  <div class="pills">
    <span class="pill">CenterPoint</span>
    <span class="pill">Point Cloud</span>
    <span class="pill">3D Tracking</span>
    <span class="pill">LiDAR Perception</span>
  </div>
  <p>Represents 3D objects as point centers, simplifying 3D detection and tracking across LiDAR point clouds. Tracking 3D objects with bounding boxes is slow. CenterPoint treats vehicles simply as single center coordinates with velocity vectors, making tracking blazingly fast. Replaced oriented anchor boxes with point-center representations, reducing the multi-task tracking problem to simple Euclidean point assignment.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2006.11275">Read source →</a>
</article>

<article class="tile">
  <h3>PillarNet: Real-Time and High-Performance Pillar-based 3D Object Detection</h3>
  <div class="pills">
    <span class="pill">PillarNet</span>
    <span class="pill">LiDAR</span>
    <span class="pill">PointPillars</span>
    <span class="pill">High-Speed Inference</span>
  </div>
  <p>Scales 2D pillar representations with sparse convolutions, running at over 100 FPS on automotive compute. Turns millions of LiDAR laser dots into vertical pillars, allowing standard 2D image computer chips to process 3D LiDAR data at 100 frames per second. Replaces heavy 3D voxel convolutions with high-speed 2D sparse convolutional backbones while preserving 3D geometric orientation. Delivered 100+ FPS execution on automotive chips while matching the accuracy of much slower 3D voxel architectures.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2205.07403">Read source →</a>
</article>

<article class="tile">
  <h3>PolarFormer: Multi-camera 3D Object Detection with Polar Coordinates</h3>
  <div class="pills">
    <span class="pill">PolarFormer</span>
    <span class="pill">Polar Coordinates</span>
    <span class="pill">Camera-Only</span>
    <span class="pill">3D Detection</span>
  </div>
  <p>Models 3D camera perception in natural polar coordinates matching sensor ray geometry. Cameras perceive the world in rays spreading outward like a fan. PolarFormer uses circular polar coordinates instead of square grids to match camera geometry. Cross-attention transformers that operate directly along polar ray distances, preserving high resolution for nearby objects.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2206.15398">Read source →</a>
</article>

<article class="tile">
  <h3>TransFuser: Imitation Learning with Multi-Modal Sensor Fusion Transformers</h3>
  <div class="pills">
    <span class="pill">TransFuser</span>
    <span class="pill">Sensor Fusion</span>
    <span class="pill">Transformers</span>
    <span class="pill">CARLA Benchmark</span>
  </div>
  <p>Pioneered transformer cross-attention to fuse camera images and LiDAR point clouds for robust end-to-end driving. Fuses camera images and laser scans using attention mechanisms so the car can see traffic lights with cameras while measuring distances with lasers. Multi-scale cross-attention transformer modules placed at multiple intermediate layers of separate 2D camera and 3D LiDAR feature backbones. Ranked #1 on the prestigious CARLA Autonomous Driving Leaderboard, setting a benchmark for multi-sensor imitation learning.</p>
  <a class="tile-link" href="https://arxiv.org/abs/2205.15997">Read source →</a>
</article>

<article class="tile">
  <h3>PointRCNN: 3D Object Proposal Generation and Detection from Raw Point Clouds</h3>
  <div class="pills">
    <span class="pill">PointRCNN</span>
    <span class="pill">Raw Point Cloud</span>
    <span class="pill">Two-Stage 3D</span>
    <span class="pill">LiDAR</span>
  </div>
  <p>Classic two-stage 3D detection operating directly on raw unordered LiDAR point clouds without voxelization. Analyzes raw 3D laser points directly without turning them into grids or pictures first, preserving razor-sharp millimeter precision. Bottom-up 3D proposal generation directly from foreground point cloud segmentation, followed by canonical coordinate box refinement. The foundational two-stage point-cloud detection architecture that inspired modern automotive LiDAR perception stacks.</p>
  <a class="tile-link" href="https://arxiv.org/abs/1812.04244">Read source →</a>
</article>

<article class="tile">
  <h3>CARLA: An Open Urban Driving Simulator for Autonomous Systems Verification</h3>
  <div class="pills">
    <span class="pill">CARLA</span>
    <span class="pill">Simulation</span>
    <span class="pill">Open Source</span>
    <span class="pill">Autonomous Benchmark</span>
  </div>
  <p>The definitive open simulation platform for autonomous driving verification, sensor modeling, and benchmark leaderboards. An open-source, photorealistic driving simulator built on Unreal Engine where researchers can safely test and benchmark self-driving software. Physics-based vehicle dynamics, flexible multi-sensor configuration (cameras, LiDAR, radar, GNSS), and full weather and pedestrian behavior generation. The standard academic benchmark used to evaluate virtually all autonomous driving neural networks before real-world track testing.</p>
  <a class="tile-link" href="https://carla.org/">Read source →</a>
</article>

</div>
