function Footer() {
    return (
        <footer className="bg-[#9B2F00] text-white py-4 px-6 w-full">
            <p className="text-center text-sm">
                &copy; {new Date().getFullYear()} BoardBuddy. All rights reserved.
            </p>
            <p className="text-center text-xs mt-2">
                An independent educational platform, not affiliated with CBSE.
            </p>
        </footer>
    )
}

export default Footer