import type { AnchorHTMLAttributes } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';

type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
};

export default function SmartLink({ to, ...props }: SmartLinkProps) {
  const isInsideRouter = useInRouterContext();

  return isInsideRouter ? <Link to={to} {...props} /> : <a href={to} {...props} />;
}