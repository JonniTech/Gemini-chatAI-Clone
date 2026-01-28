import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from '@/hooks/useTheme';
import { HiClipboard, HiCheck } from 'react-icons/hi2';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface MarkdownRendererProps {
    content: string;
    className?: string;
}

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
    const { theme } = useTheme();
    const [copiedCode, setCopiedCode] = useState<string | null>(null);

    const copyToClipboard = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    return (
        <div className={cn('prose prose-sm dark:prose-invert max-w-none', className)}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    code({ className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        const codeString = String(children).replace(/\n$/, '');

                        if (match) {
                            return (
                                <div className="relative group my-4">
                                    <div className="flex items-center justify-between bg-secondary/80 px-4 py-2 rounded-t-lg border-b border-border/50">
                                        <span className="text-xs font-medium text-muted-foreground uppercase">
                                            {match[1]}
                                        </span>
                                        <button
                                            onClick={() => copyToClipboard(codeString)}
                                            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {copiedCode === codeString ? (
                                                <>
                                                    <HiCheck className="h-4 w-4 text-green-500" />
                                                    Copied!
                                                </>
                                            ) : (
                                                <>
                                                    <HiClipboard className="h-4 w-4" />
                                                    Copy
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <SyntaxHighlighter
                                        style={theme === 'dark' ? oneDark : oneLight}
                                        language={match[1]}
                                        PreTag="div"
                                        customStyle={{
                                            margin: 0,
                                            borderRadius: '0 0 0.5rem 0.5rem',
                                            fontSize: '0.875rem',
                                        }}
                                    >
                                        {codeString}
                                    </SyntaxHighlighter>
                                </div>
                            );
                        }

                        return (
                            <code
                                className="bg-secondary/80 px-1.5 py-0.5 rounded text-sm font-mono"
                                {...props}
                            >
                                {children}
                            </code>
                        );
                    },
                    pre({ children }) {
                        return <>{children}</>;
                    },
                    p({ children }) {
                        return <p className="mb-4 last:mb-0 leading-relaxed">{children}</p>;
                    },
                    ul({ children }) {
                        return <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>;
                    },
                    ol({ children }) {
                        return <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>;
                    },
                    li({ children }) {
                        return <li className="text-foreground/90">{children}</li>;
                    },
                    h1({ children }) {
                        return <h1 className="text-2xl font-bold mt-6 mb-4">{children}</h1>;
                    },
                    h2({ children }) {
                        return <h2 className="text-xl font-bold mt-5 mb-3">{children}</h2>;
                    },
                    h3({ children }) {
                        return <h3 className="text-lg font-semibold mt-4 mb-2">{children}</h3>;
                    },
                    blockquote({ children }) {
                        return (
                            <blockquote className="border-l-4 border-primary/50 pl-4 italic text-muted-foreground my-4">
                                {children}
                            </blockquote>
                        );
                    },
                    a({ href, children }) {
                        return (
                            <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary underline underline-offset-4 hover:text-primary/80"
                            >
                                {children}
                            </a>
                        );
                    },
                    table({ children }) {
                        return (
                            <div className="overflow-x-auto my-4">
                                <table className="min-w-full border border-border rounded-lg overflow-hidden">
                                    {children}
                                </table>
                            </div>
                        );
                    },
                    th({ children }) {
                        return (
                            <th className="bg-secondary/50 px-4 py-2 text-left font-semibold border-b border-border">
                                {children}
                            </th>
                        );
                    },
                    td({ children }) {
                        return (
                            <td className="px-4 py-2 border-b border-border/50">{children}</td>
                        );
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}
