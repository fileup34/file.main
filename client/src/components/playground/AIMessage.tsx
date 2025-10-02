import AIAvatar from "@images/playground/AI-avatar.png";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import ReactMarkdown from "react-markdown";
import gfm from "remark-breaks";
import remarkGfm from "remark-gfm";
import TablerIcon from "../TablerIcon";
import { Link } from "./markdown_components/Link";
import PulseLoader from "react-spinners/PulseLoader";

export default function AIMessage({
  content,
  type,
}: {
  content: string;
  type: string;
}) {
  const [copied, setCopied] = useState(false);
  console.log('key', type);
  return (
    <div className="message-container">
      <img src={AIAvatar} className="avatar" />
      <div className="message ai-message">
        {type === "typing" ? (
          <PulseLoader size={10} />
        ) : (
          <>
          <div className="absolute" style={{top: 10, right: 10}}>
            <CopyToClipboard
              text={content}
              onCopy={() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 3000);
              }}
            >
              {copied ? (
                <span style={{ color: "green" }}>
                  <TablerIcon icon={IconCheck} stroke={2} size={20} />{" "}
                  <small>Copied</small>
                </span>
              ) : (
                <span>
                  <TablerIcon icon={IconCopy} stroke={2} size={20} />
                </span>
              )}
            </CopyToClipboard>
            </div>
            <ReactMarkdown
              remarkPlugins={[gfm, remarkGfm]}
              components={{ a: Link }}
            >
              {content}
            </ReactMarkdown>
          </>
        )}
      </div>
    </div>
  );
}
