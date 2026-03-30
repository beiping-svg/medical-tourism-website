"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Globe, User, ChevronDown, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/services", label: "医疗服务" },
  { href: "/hospitals", label: "医院列表" },
  { href: "/about", label: "关于我们" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">H</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-xl text-foreground">HelloChinaTrip</span>
                <span className="text-primary font-semibold text-sm block -mt-1">Medical</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => setContactOpen(true)}
                className="text-muted-foreground hover:text-primary font-medium transition-colors"
              >
                联系我们
              </button>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <span>中文</span>
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>中文</DropdownMenuItem>
                  <DropdownMenuItem>English</DropdownMenuItem>
                  <DropdownMenuItem>日本語</DropdownMenuItem>
                  <DropdownMenuItem>한국어</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Login/Register */}
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <User className="w-4 h-4 mr-1" />
                  登录
                </Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  注册
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-muted-foreground hover:text-primary font-medium transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                className="block w-full text-left py-2 text-muted-foreground hover:text-primary font-medium transition-colors"
                onClick={() => { setMobileMenuOpen(false); setContactOpen(true) }}
              >
                联系我们
              </button>
              <div className="pt-4 border-t border-border flex flex-col gap-2">
                <Button variant="outline" className="w-full justify-center">
                  <Globe className="w-4 h-4 mr-2" />
                  语言切换
                </Button>
                <Button variant="ghost" className="w-full justify-center">
                  登录
                </Button>
                <Button className="w-full justify-center bg-primary hover:bg-primary/90">
                  注册
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Contact Dialog */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>联系我们</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground text-sm">如有任何问题，欢迎通过邮件联系我们</p>
            <a
              href="mailto:北平的春天2024151568@qq.com"
              className="text-lg font-semibold text-primary hover:underline break-all"
            >
              北平的春天2024151568@qq.com
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
