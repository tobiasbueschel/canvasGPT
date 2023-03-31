"use client";

import { ChangeEvent, KeyboardEvent, useState } from "react";
import useSWRMutation from "swr/mutation";
import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";
import { Bebas_Neue } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Button from "./components/Button";
import Textarea from "./components/Textarea";
import Head from "./components/Head";
import loadingMessages from "./loadingMessages.json";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
});

async function fetcher(url: string, { arg }: { arg: Form }) {
  const randomIndex = Math.floor(Math.random() * loadingMessages.length);
  const selectedMessages = loadingMessages[randomIndex];
  const toastId = toast.loading(selectedMessages[0]);
  let messageIndex = 1;

  // Show a different loading message every 10 seconds
  const intervalId = setInterval(() => {
    if (messageIndex < selectedMessages.length) {
      toast.loading(selectedMessages[messageIndex], {
        id: toastId,
      });
      messageIndex++;
    } else {
      clearInterval(intervalId);
    }
  }, 10000);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: JSON.stringify(arg),
    });
    const data = await response.json();

    clearInterval(intervalId);

    if (!response.ok || data?.error) {
      let errorMessage = data?.error
        ? data.error
        : "Error generating Lean Canvas";

      toast.error(errorMessage, {
        id: toastId,
      });
    }

    toast.success("Lean Canvas created", {
      id: toastId,
    });
    return data;
  } catch (error: any) {
    clearInterval(intervalId);
    toast.error("Error generating Lean Canvas", {
      id: toastId,
    });
  }
}

const canvasElements: CanvasElement[] = [
  {
    id: "problem",
    label: "Problem",
    placeholder: "Top 3 problems",
    row: 1,
  },
  {
    id: "solution",
    label: "Solution",
    placeholder: "Top 3 features",
    row: 1,
  },
  {
    id: "uniqueValueProposition",
    label: "Unique Value Proposition",
    placeholder:
      "Single, clear and compelling message that states why you are different and worth buying",
    row: 1,
  },
  {
    id: "unfairAdvantage",
    label: "Unique Advantage",
    placeholder: "Can't be easily copied or bought",
    row: 1,
  },
  {
    id: "customerSegments",
    label: "Customer Segments",
    placeholder: "Target Customers",
    row: 1,
  },
  {
    id: "existingAlternatives",
    label: "Existing Alternatives",
    placeholder: "List how these problems are solved today.",
    row: 2,
  },
  {
    id: "keyMetrics",
    label: "Key Metrics",
    placeholder: "Key activities you measure",
    row: 2,
  },
  {
    id: "highLevelConcept",
    label: "High-Level Concept",
    placeholder: "List your X for Y analogy (e.g. YouTube = Flickr for videos)",
    row: 2,
  },
  {
    id: "channels",
    label: "Channels",
    placeholder: "Path to customers",
    row: 2,
  },
  {
    id: "earlyAdopters",
    label: "Early Adopters",
    placeholder: "List the characteristics of your ideal customers",
    row: 2,
  },
  {
    id: "costStructure",
    label: "Cost Structure",
    placeholder:
      "List your fixed and variable costs.\nCustomer acquisition costs\nDistribution costs\nHosting People\nEtc.",
    row: 3,
  },
  {
    id: "revenueStreams",
    label: "Revenue Streams",
    placeholder:
      "List your sources of revenue.\nRevenue Model\nLife Time Value\nRevenue\nGross Margin",
    row: 3,
  },
];

const initialCanvas: Form = {
  startupIdea: "",
  problem: "",
  solution: "",
  uniqueValueProposition: "",
  unfairAdvantage: "",
  customerSegments: "",
  existingAlternatives: "",
  keyMetrics: "",
  highLevelConcept: "",
  channels: "",
  earlyAdopters: "",
  costStructure: "",
  revenueStreams: "",
  error: "",
};

export default function LeanCanvas() {
  const [canvasState, setCanvasState] = useState<Form>(initialCanvas);
  const [isCanvasPopulated, setIsCanvasPopulated] = useState(false);
  const { trigger, isMutating } = useSWRMutation("/api/generate", fetcher);

  function handleCanvasChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    setCanvasState((prevState) => ({
      ...prevState,
      [event.target.id]: event.target.value,
    }));
  }

  // TODO: move this to a proper form and submit handler
  async function handleEnterSubmit(
    event: KeyboardEvent<HTMLTextAreaElement>
  ): Promise<void> {
    // When pressing enter fire off the request, but allow shift+enter to create new lines
    if (event.code === "Enter" && !event.shiftKey) {
      event.preventDefault();
      await handleSubmit();
    }
  }

  async function handleSubmit(): Promise<void> {
    if (canvasState.startupIdea === "") {
      toast.error(
        "Please enter a startup idea before creating your Lean Canvas"
      );
      return;
    }

    // Don't send previous error when making a new request
    const response = await trigger({ ...canvasState, error: "" });
    setCanvasState((prevState) => ({
      ...prevState,
      ...response,
    }));
    setIsCanvasPopulated(true);
  }

  async function handleRegenerate(): Promise<void> {
    const newCanvasState = {
      ...initialCanvas,
      startupIdea: canvasState.startupIdea,
    };

    setCanvasState(newCanvasState);
    if (canvasState.startupIdea === "") {
      toast.error(
        "Please enter a startup idea before creating your Lean Canvas"
      );
      return;
    }

    const response = await trigger(newCanvasState);
    setCanvasState((prevState) => ({
      ...prevState,
      ...response,
    }));
    setIsCanvasPopulated(true);
  }

  async function handleCopyToClipboard(): Promise<void> {
    try {
      const leanCanvasText = canvasElements.map(
        (element: CanvasElement) =>
          `${element.label}\n${canvasState[element.id]}`
      );
      const textToCopy = `Lean Canvas Generator\n\n${leanCanvasText.join(
        "\n\n"
      )}`;
      await navigator.clipboard.writeText(textToCopy);
      toast.success("Copied Lean Canvas to clipboard");
    } catch (error) {
      toast.error("Failed to copy to clipboard: " + error);
    }
  }

  function handleClearAll(): void {
    setCanvasState(initialCanvas);
    setIsCanvasPopulated(false);
  }

  return (
    <main className="min-h-screen lg:h-screen flex justify-center items-center">
      <Analytics />
      <Head />
      <div className="overflow-scroll lg:overflow-hidden p-4 w-full h-full xl:h-11/12 xl:w-5/6 3xl:h-5/6 3xl:w-5/6 flex flex-col justify-center items-center ">
        {/* GitHub Logo */}
        <div className="flex">
          <a
            className="flex items-center justify-center bg-white hover:bg-gray-100 active:bg-gray-200 space-x-2 py-2 px-6 text-black text-sm shadow-lg rounded-full font-medium"
            href="https://github.com/tobiasbueschel"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Image
              src="/github.svg"
              alt="GitHub Logo"
              width={20}
              height={20}
              priority
            />
            <p>Soon on GitHub</p>
          </a>
        </div>

        {/* Main user input field */}
        <div className="flex flex-col justify-center items-center w-full my-4 md:my-8">
          <h1
            className={`${bebas.className} text-black mb-4 font-black bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-4xl uppercase text-transparent sm:text-5xl lg:text-7xl`}
          >
            Lean Canvas Generator
          </h1>
          <p className="mb-4 text-center text-gray-500 italic text-xs">
            This technology demo showcases the capabilities of Generative AI and
            hopefully provides you a starting point for new ideas.
            <br></br>
            It is important to note that the approach suggested by
            OpenAI&rsquo;s GPT 3.5 model should not be viewed as an endorsement.
          </p>
          <div className="relative w-full h-full flex-col sm:flex items-center justify-center">
            <div className="flex flex-col w-full lg:w-2/3 2xl:w-1/3 bg-white shadow-lg rounded-lg p-2">
              <Textarea
                className="w-full"
                id="startupIdea"
                label="What is your startup idea?"
                placeholder="Tell me what you envision your startup to be..."
                onChange={handleCanvasChange}
                onKeyUp={handleEnterSubmit}
                disabled={isMutating}
                value={canvasState.startupIdea}
              />

              <div
                className={`${
                  isCanvasPopulated ? "mr-auto" : "ml-auto"
                } flex mt-4 items-between justify-around`}
              >
                {isCanvasPopulated ? (
                  <>
                    <Button
                      variant="primary"
                      className="mr-2"
                      onClick={handleRegenerate}
                      disabled={isMutating}
                    >
                      Regenerate ✨
                    </Button>
                    <Button
                      variant="secondary"
                      className="mr-2"
                      onClick={handleClearAll}
                      disabled={isMutating}
                    >
                      Clear all
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleCopyToClipboard}
                      disabled={isMutating}
                    >
                      <Image
                        src="/copy.svg"
                        alt="Copy to clipboard"
                        className="inline w-4 h-4 stroke-black"
                        width={20}
                        height={20}
                        priority
                      />
                    </Button>
                  </>
                ) : (
                  <Button onClick={handleSubmit} disabled={isMutating}>
                    {isMutating ? (
                      <>
                        Loading&nbsp;&nbsp;
                        <Image
                          src="/spinner.svg"
                          alt="Loading spinner"
                          className="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600"
                          width={20}
                          height={20}
                          priority
                        />
                      </>
                    ) : (
                      "Generate ✨"
                    )}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Lean Canvas */}
        <div className="grid grid-cols-10 auto-cols-fr auto-rows-fr gap-4 h-full w-full">
          {canvasElements.map((element, index) => (
            <Textarea
              key={index}
              className={`h-40 lg:h-full flex flex-col col-span-10 ${
                index === 10 || index === 11
                  ? "sm:col-span-5"
                  : "sm:col-span-5 lg:col-span-2"
              }`}
              id={element.id}
              placeholder={element.placeholder}
              label={element.label}
              disabled={isMutating}
              onChange={handleCanvasChange}
              value={canvasState[element.id]}
            />
          ))}
        </div>
      </div>
      <Toaster />
    </main>
  );
}
