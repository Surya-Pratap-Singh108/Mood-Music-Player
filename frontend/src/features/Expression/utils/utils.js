import { FaceLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";



export const init = async ({videoRef,landmarkerRef,streamRef}) => {
      // Load MediaPipe vision files
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      // Create FaceLandmarker
      landmarkerRef.current = await FaceLandmarker.createFromOptions(
        vision,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
          },
          outputFaceBlendshapes: true,
          runningMode: "VIDEO",
          numFaces: 1,
        }
      );

      // Start camera
      streamRef.current = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = streamRef.current;

      await videoRef.current.play();

    };

export  const detect = ({videoRef,landmarkerRef,animationRef,setExpression}) => {
      if (!landmarkerRef.current || !videoRef.current) return;

      // 🔴 IMPORTANT: wait until video has real dimensions
      if (videoRef.current.videoWidth === 0) {
        animationRef.current = requestAnimationFrame(detect);
        return;
      }

      const results = landmarkerRef.current.detectForVideo(
        videoRef.current,
        performance.now()
      );

      if (results.faceBlendshapes?.length > 0) {
        const blendshapes = results.faceBlendshapes[0].categories;

        const getScore = (name) =>
          blendshapes.find((b) => b.categoryName === name)?.score || 0;

        const smileLeft = getScore("mouthSmileLeft");
        const smileRight = getScore("mouthSmileRight");
        const jawOpen = getScore("jawOpen");
        const browUp = getScore("browInnerUp");
        const frownLeft = getScore("mouthFrownLeft");
        const frownRight = getScore("mouthFrownRight");

        let currentExpression = "Neutral 😐";
        

        if (smileLeft > 0.5 && smileRight > 0.5) {
          currentExpression = "happy";
        } else if (jawOpen > 0.1 && browUp > 0.1) {
          currentExpression = "surprised";
        } else if (frownLeft > 0.001 && frownRight > 0.001) {
          currentExpression = "sad";
        }

        setExpression(currentExpression);
        return currentExpression;
      }
    };