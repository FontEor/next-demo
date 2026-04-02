import Link from 'next/link';

export default function NotFound() {
    return (
        <div style={{ textAlign: 'center', padding: '50px 20px' }}>
            <h1>404</h1>
            <p>页面未找到</p>
            <Link href="/">
               返回首页
            </Link>
        </div>
    );
}