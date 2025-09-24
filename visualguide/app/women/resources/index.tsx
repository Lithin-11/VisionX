import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
} from 'react-native';
import tw from 'twrnc';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import Swiper from 'react-native-swiper';

const resources = [
  {
    title: 'Financial Independence for Women',
    description: 'Learn the basics of budgeting, saving, and investing tailored to women’s financial needs.',
  },
  {
    title: 'Investment Strategies',
    description: 'Understand how to grow wealth through smart investments with low risk and high returns.',
  },
  {
    title: 'Building a Financial Safety Net',
    description: 'Learn how to secure yourself with emergency funds, insurance, and debt management.',
  },
  {
    title: 'Retirement Planning',
    description: 'Discover the importance of early retirement planning and how to maximize retirement savings.',
  },
  {
    title: 'Entrepreneurship & Financial Growth',
    description: 'Learn how to start and grow a business with financial literacy tips that target women entrepreneurs.',
  },
];

const testimonials = [
  {
    name: 'Sara L.',
    message: 'Thanks to VisionX, I have taken control of my finances and feel empowered to make informed decisions.',
  },
  {
    name: 'Emily R.',
    message: 'The resources provided are incredibly helpful. I now feel confident in my financial planning!',
  },
  {
    name: 'Nina S.',
    message: 'I learned how to invest wisely. VisionX has changed my financial future for the better!',
  },
];

const FinancialKnowledgeScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="black" />
      <SafeAreaView style={tw`flex-1 bg-gray-100`}>
        <View style={[tw`bg-purple-800 py-2 px-4 flex-row items-center justify-between shadow-md`, { paddingTop: StatusBar.currentHeight }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color="white" />
          </TouchableOpacity>
          <Text style={tw`text-xl font-bold text-white`}>Financial Literacy</Text>
          <View style={tw`w-6`} />
        </View>

        <ScrollView style={tw`flex-1 px-4`}>
          <View style={tw`flex items-center mb-6`}>
            <Text style={tw`text-3xl font-bold text-purple-800 p-4`}>Empower Your Financial Journey</Text>
            <Text style={tw`text-lg text-gray-600 mt-2 text-center p-4`}>
              Resources and tips to improve financial knowledge for women.
            </Text>
          </View>

          {/* Motivational Quote Section */}
          <View style={tw`bg-purple-200 p-4 rounded-lg mb-6`}>
            <Text style={tw`text-lg italic text-purple-800 text-center`}>
              "The best time to plant a tree was 20 years ago. The second best time is now."
            </Text>
            <Text style={tw`text-sm text-gray-600 text-right mt-2`}>- Chinese Proverb</Text>
          </View>

          <View style={tw`mb-6`}>
            <Text style={tw`text-2xl font-bold text-purple-800 mb-2`}>Featured Tips</Text>
            <Swiper style={tw`h-56`} autoplay paginationStyle={tw`bottom-0`}>
              {/* First Slide */}
              <View style={tw`flex justify-center items-center bg-white rounded-lg shadow-md p-4`}>
                <Image 
                  source={{uri: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUQERIQFRUVFRIPEhAVEBUVFRAQFREWFhUSFhUYHSggGBolGxUVITEhJSkrLi4uFx8zODMsNygtLi0BCgoKDg0OGhAQGC0lHR8tLS0tLSstLS0rLS0tKy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tK//AABEIAKgBKwMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAFAAIDBAYHAQj/xABBEAABAwIEAgcFBQQKAwAAAAABAAIDBBEFEiExBkETIlFhcYGRBzJCUqEUI7HB0VNicpIVFiQzQ4Ki4fDxNIOy/8QAGQEAAwEBAQAAAAAAAAAAAAAAAAECAwQF/8QAIxEAAwACAgIDAQEBAQAAAAAAAAECAxEhMQQSE0FRYRRSIv/aAAwDAQACEQMRAD8A2i8XqSQzxDMUxIRg6p2K1wjadVzfHMXdI4gHRVM7E2e4/jhkJaDp2rNyar2pemROWqJKcjyE10qkrAqJck2M9keoC/VSuaqr1DGGKOW4VkoRQyoqCrTJY0phUjlG5NgeJLy6V0gEVreA6rJcd6yJRbh6bLfxQDNfxFWZnAAqGkpBluhrpC990a6UMZ5LRfpm/wAA2IkNuqmAVZ+0NI2zAXTKzNM/K3bmfyCMYJQBkjPEKe2PWkbDjCp/sr/4VyBdV43NqZ3guVIY5HBIleJsh0SKBNa65T6dQS6uViPZZrsolc5VJnKcqvKE2BBzRegbohA3Rui2RImWrJpCemlWIicFA5isuUTgkwRXcxNyqYheWS0M+jFTrqwMG6jr8SawHVc/4h4gzEtaVnK2Ns94lxovJa0rMZl5LJfVQ51slokhq3JkD0yqcoYXpbAdXOQ8PV6r2Q0qaGiYyKu8p10wqWMfC6xRinfcKtgWFOnkAGw3/RavEOHDEzMBsE5ehMBEqKRPUb1oxEYKcCmJzUhjireFOt6qqVJQusfNAjV0rQOsmTSukdkb5nsCrmo0sEVwWmAFz4lX/CP6WKOgDG7KWiH37PHZSVM4Av6KjglTnqWgcin0T3yG+Pnf2c+X4rmC6Z7RDaDzC5gSpZaHEqOZ2iWZRTnRSygad1aZsqzd1YChFCc5V5SpHqN4QwIRujNFshEe6N0pFk5EyyE0qxSUz5XtiiY573GzWNFyf+dq3mC+y+R1nVkgjG/Rx2c/wLth5XTq1PY5h10c4ITS1dwfwdhzG5BA0/vOc4uPndY7iXgVgBfSOcHDXoXG4d/C46g9xWSzy3o1fj0ls56Wptk57HA2III0II2PYm6rUxNXxDiz3vLQdFm5JCiEzb6nmqz4VWhFIzJpqFPJAqktP2JMBkr7qNhUtLROke2MbuIaurUXA8EcALwCSNSdyVjkyqOzbHhrJ0cmmfoqLlreIeHy1x6L0WefhE97dG5P3TWxVjqXplG6fDEXENG5NgiUfDdSdoz6rZcGcDS5g+VtuzuCXshKKf0GuA8ADGgka7laXiahBiIA5I3Q4Z0TQAo8SjuwgpKkxuGjgdVHle5vYSq7kb4spckxPagRK23szIynNTXJzUwJFEJMpUqrObdwHekwNFg8Zf1jtyWnjkDQhuDxgMHgmV9SfdG5Wi4Rm+eD2sqTI7I3zPYEX4Zo8kzUPwyltqfG60GAtvOO4IS+xN/Q32kO+48wuWueupe05v3I8Vyi6llySZkyc6L0FNm2UlFOMaqwQooRqpikBE5RPUrlE9JjImtuUYw6B73MijBc97gxjRu5xNgEKi3XavZJwa6K2I1LSHkEU0RGrWkayu7CRoB2XPNS6UrZUy6ejY8I8LRYfCAAHTOA6aa2pd8rexg5BXaursvcRrC3kgs0+bVcVVtnfMaQpqjVU5JNV5I5UJZgX5RvukPYL4g4W6cmWEtbIfeYdGyHtvyd+Ky7uFq0G32aU94sR6grpsCJteFtOepWjKsE09nGXqu9TO1SDQu84Ct0a9MSsZlewTCnVMgjb5nsCQitw/EPtEZPautcVWjpQ69tAB4leYNwLDCA8i7hrco3VPhkHROyntG4WOTHLe2bY8lJak5HDIb3OqJw1MXNq28/CtM74Wjw0/BDqjgpnwPcPqo+OWWs1rsp0dZBpoFpsPxGIaCyyc/CMzfdc0+oVGTCaqP4XeRuo+H8Za8hfaOn9M1w0ss9jDyAbLKRYtUxaHN5ghPk4ie4WIUvHRazQZri+HO0u5jVYkldBxGYyNItuLLHTYLINl0w+OTkrW+AbdPYrM2FTMbncx1jsbKsxWSSFVr9ceKsFU3us66GBsaepyx+SVAzO7MUIoXF4A5I/S9UK1yQ+AmXhoVvhCfPUG3ILNV9YT1W7lav2eUWUucdyd02xa4J/aW28XkuQErtHtCjvH5Li0g1UUVI9pXk2ya0pSnRIoZCFI5NhTnJAQvTAwkgAEk6AAXJPYAimE4HUVTstPC+QjcgdVvi46Bdl9n3s9bRgT1Ia+bcDdsXcO096zu0jSIdGe9mXszcXNq65lgLOip3bk8nvH4BdglIHZ2WVuMWCG4hJbVc11vlnTjlLhAzEmB2x8R+o7FnZpbaeSuYjW38e1CZ5GsaZHmzQLn9B3rFdnX9FbGMTELATq52jGc3O/QdqhwSF1i9+rnauP5DuQala6eYzyeDG/IwbAfiVqYdAqI0XM9l50veoQ5OsjQt6OW51FJKmAr1jF6h5Q9hXQ/ZawZnE73XO5HgaLacBVgY/fdMTOncZYiYad7m7hpI9FlvZ9C57OmkcXOd1iT38lpMaiE8Bb2tI+iyfBEzoy6B3wkgeHJc+dPR0eNrbNzKwKhO0jYq4ZFTqpNFynWkgXLXStOhv9VXPEbm6PYD5KyJNVBVRtduAqWRk1ikcziGB2jmWXrm0Mu4YPKyDTULSqUlEb9Uq1lIfjmhfwxTv/u3keDr/iqr+CzcfeAtuLgt1tzCAvlljIsSj0OMOay73H1Wk2mYXjcl3GaCNwbFlFhv+QWDx/g/d0a1X9Lsd8Q9U5taDzBWhmcgrKR8Zs4FC3C7rLseJYfFMDoLrCYtwu5jszPRPYDsLiAaE6trLaBVhKWNs7QqtTgvdmO3JXsjQTw2L4nbn6dy3XBs+pHesOX5RZG+EcQs8jvTXAnya3i9uZh8FxOvZle4d5Xc69mdh8FxniWHLM71U0OQUClIU0L3KSQ1oJJIaGgXJJNgAOZUFj4VreA+Dn4hLdxLIGEdLJzcf2bD29p5LXcHeyhrWCbESS4gOFM1xAZz67mm5PcNPFb8Oip2COFrWNboGtFgFjeZJcHRjwNvku0VLBSxCKFjWMaLBoFvM9pUVLUmaWwvlb1nH8G/87CgM+JZjl1JOgHab7BamkpxDGG8/ece1x3/AE8lyqnTOxx6L+snqKoBZ/FqzRS19SN+fasvUyuLyO/1/QqXWxzGiUDMblZ3H6npXCJvutNz3uWlq6dzYM/zXDfDmVmY6Y3umikuNlighAACItKrwsRGKPS55KiHwext5qm7EBfq6jke1U56w1B6OK4iGjn85O5v7vfzV+KnAAFghko5qMPkacrmn0XlSzILruWJ4BHYnKPRcU40jcJTHGxx7bNK9H2PM0ZmqrLlH+HsSykarOjB6hx0ik9EQpeH6zcROST5Bo7Nw/jwc3I4q4IGtk6Qc91zfAMKrA4ZmEDRdRFE8xC461lVL2WmKK9HsuCQO1UczVncOqp2uLHNNgdD3K/UzuHIrhuHLPRi1fRFXMIBIQGTEX3sidRO4hBKiQA6qUaMkNc7mo24lqhs1Rc2BRHCGxg5nW81anZnWT1ClLROmIcRYbqLiujLYiGg+SOU+LwtFgQoqvEoX6EhbTOjkvI6OJdJUtOgk9Cr1LjNS33mOPkV07JTH5U9tPTfuqzM57HxG8bteP8AKVfp+JGu0eD5hbQ0VKeTUhhdMeTUAYTE5IpBoAgzHBmy61HgdOdmtU44Ygd8LVSYmjjFTW6K9wpMRLc811k8FQH4G+ilg4KhabhoR7C0UzVDo9+S5Vxc37zMu4HhllrWQmu4Bhk95oKbrYJHA7rrHs04AljkixGsAY1oMkMBHXLiOrI8bNsDcDU7XtZH8M9m1M2eN7mAhj2yEcjlOYA91wFq8erSy78rZG/s3EtHqAuTyMrlaR1ePj93sGYxjoBIaUBnxEu5r2tx2J5/8CFveHk/kEOkeH+6Oj7g0Gy4lv7PUVKeFLD/AAlB0tS0naMOl8/dH1N/JanEJXOJDdhoTyCCcBsa10jekzOcwEXZlNmuIJ3OnWC0GIuAblGgWi4RlV+1mXrydRz7O0doVXDKYyytb8xAPc3mfS6diRI17CLd2tkZ4bhyAzHc9Vnhzd+XqnK5HdPQSxula5gaALNFgOwDQBYuejAOq2VTPcIFVAXv5p12RjeloEiGyE1dW6oPRR6RDRzv2vcP3fx8FarukqLsiBEezpPn/db3d/NSU1IIxlshDpEtNThgAAU116G3UvQoI4OhzQBwsUEmwanuS4Nv5LQkINimAtm3c4eBIXeeYVm0VKPk+ilaymHy/RAJuBCTpNL/ADlQO4Dfynl/mQBqmvpxzb9FIa2G1sw9VjTwFL+3k9VG/gKb9u5AGxj6J5OQA21NrIViTojdvMaW7FX4f4fqaUutI14dbRw2I80NrOFqx73P6VnWJd7p0v5pNbKVNdEFRTtdoHPQufh0P1zyIn/VOtGvSx/yn9U13DNcPji9HfqkoSKeWmUKbhSIaue/zROg4Thk91xNu9RTcN11suaLX+JHuBcClpQ5srgXOJdpeyekRtspjgmPv9U4cFx9/qtw1o7k5rAdkxGMbwfF2IbjOBxMbYaFbLG8SjgYS4hc1krJq2XqXDAd+1AE9NgBIvc+qJU2A25lG8Nw9waAUWipgDZAASmwuyIw0tkTyMbum/aowgCFkSlaxOFYxSxVTSdkAMyqnW10cQu9wARCp61sqD8VYDFUUz4zfOR1SCb5vBAGaxX2j00J0Oex1a3Ukc0Sdi8NZD0tO8PaRqB7zD8r27tPcVz6i9lc7j946w7hyWqwf2ZRREOzPzfMHEH1Cxy4fkRthzPG+ilLROJsGk+SKYVw29xu/qt+tu4LT0PD7Y9i495cT+KJNp7dqiPHS7ZtfmU+lo5bx5i0mG1VNUwt6jLxvj/aROHWbft0Bv2gLWYdxJTV0eenla42u5hNns7nM3C9464abWQOZ8Q1aewjZcE+y1eHVDZWhzJIzdrrXa4bEHtBHJaZMKvoxx5nDO21UVyATpe/iiJqbAAaWFh3LD0ntJpZYwaiKWKUbhjM7XHtaRqPNaHApmVbc8DyWbFzmPbr2WIF1z/Da40dfzw1tstVNXYEk2A3KG07HVLwDdsV9Rzf493cjNdgugJ6wF7jl42UtNEGDQIcOXpjnImtyW5ImtZkaABtYBZ+sg1RuSbRBsSr2jQm5+VouT3WUvsuGVHvbE0vkNgP+WHaUClxmpcS5gY1p91pbcgd5vupKmGWZ2eQFrR7rOTe89pVlsIsqTE0azHeMhA/JkdodTyQp3tCJfpG61vVbSswSKTVzWnyVZvC9OPgb6Bdh5ZjW8fy9a0Tj2C+ygHHc+QnonX/AAW8bw5APgb6BPHD8O2RvoEAc/k45qMrQIneKUnGtWXACF3hcaroQwKHbK30Cf8A0NFvlHoEAc6j4yrC4/cO8LheQ8X1pDiIHHzGi6QMJi3yj0Tm4XGPhHogDmo4rrcn9ye85hdTy8TVtm/cG38QXRRhke2Ueid/R8fyhAHPP6xVucXhHd1lNFjtcXn7lvd1j+i332BnyhO+xM+UJgYCPG60ZrxNv/Ef0U+HYvXEaRM536x/Rbj7Gz5Qnsp2jYBAjmE2FVdXKftALWg+6NitjhGBtiaAGgLQiMdgXtkhleOABQ1VO6+Znor9kgmALtJfVl1Xex1/7tHgvCEbABmN/JieyOT5QvcY4kpqZ3RyOOe2bI1pJsdiTsPVA5PaLADZsMx7yWN/MpOkPTNLHA7mbKR1MsxF7QIj/gS+Tmn9EbwLiGGrzCLMHMsXMcLEA89DqEeyYaZeEZWWr8Nq55XBlU5rcxAjGaPKAdszPe81sbINg7CZHuDj7799fiOnIrDO3wl9mmL7Zja7ApmXDnh1tz0ryT6i6DzUr265reDzf6LoONxk32O+uuuvmshXtPMu7rF2noFw+z2dafBWhrKiMZmyyWHa9xYPEG4K3tdw9BOLvY119b23CwDaUFzWuubvaOsdTc95uutAAaDYaAdy7fGb0zmz/RipfZzRH/DHktDg+CR08IhjGUDZFErrqVHO5KssItYkIZLDG25c9qMvaDuAq0kLPlHonTVLTHKcvcgAQRSXIOYXI3NvReR0zGe61o8kZdC3k0DyVOemB2JC5ax/h1zm/wCgTWMBvp/uhLmAFHpqAn4j6KD+jB3+qhYqNXng29krJ9krLqPPGWSsn2SsgBlkrJ6SAG2SsnJIAbZKy8kla33nNHiQFAcRh/ax/wA4S2g0WLL2yZFOx3uua7wcCm1riI3lrg0hriHEXym29uaN8bAlsvFisUoqgNEj6gkHXV7m/wCkCwWfqqrIdXEn92/LxXO/JX4bLCzq1kIxjEJo3BkMTXnLmLi8C2p0y3F9t1luCMYkdUmJxIYWus1zz72hFgedgdlrMUmLZY8rCXEG7gLjIPg8bm6qsu8fshKNVpmcqsdrG+9ZncI229TdD5eMKhnx5u7o2n8EZ4jY0a2drqes24PhdYTEIg46dO4a3aHR7eLOsFx/Le+zdRP4dYwHEenhbISwvt12tPum5sCL3GiIrB+zNha6ZvRtaCGOJzEuuCcoJOp0J1PZzvpvF34q9pTOa59aaMjBSySyyPe5sgD3DLIwANANgzQFuneEExjCYrkhjG77dGAD/IFsad4bUSt5XB8yATuhWMRtzOHZv72n+pcF7TfP2dM6Od1NJ2Hus2QD6Bl/qiXs8AZXNAcG6SNIAJLwWnqkm5AvY8hcBT1tOznYg6atvc/53/kqOEvbFVRvIysDmPJNg1oDuxoAPduiL/8AaLcpyzsqEYc0NmkjF9HX3uesM23miuZBWACreCb3yOF+VwBb6Lr8jpP+nLi7ZDjcRBOpHpdZGtj7Xm3ZcafVbLHYtdL7aWe78isdXREk6vH+aQ2+q4XxR1LooVEdhmYS3KQQ88j2jYAjtXU6STNGx173Y11+27Qbrk9RE0C4Fz2u/W5K6ZhM94IiSCTGy5AAF8o5DZdfjPsxzLoI5k0uURlTC9dRholc9McUy6aSkWhPKge5SFROCQyJ7lHmUjmLzokxGkSTrJWVGQ1KydZJADbJWTkkAeWUFbEXMc1rnNJGjm7jwVhJJraAxuJcPFtnZ3vJ1ILMx9boS7C5dxHIey0ZXSElz/5+ezZZnroweDYNViVsmQMANzmOtuYsFrq2mdJE+MuAL2OZe17Ei11dSstoxqVozq3T2Y7EWvZEGEyDLpdhytt9brC4vUuvYzuH/sv9A1dqdGDuAfJRfZWfIz+ULD/Kt9mvzfw4bhFI51RG+JszrODnPDHjQEH3n68uS6xXPmkYMoykODiXA7DcdXUI8GAbAL3KtVi1LnZDybe9GVxZ5cwEFua24eC2/nZYvEjUm4u0DXrZhtfuJC6vUUMbxlexpHZZD38MUZ3p4z3EXHoVz/5a32jX5lro5nws50VUxwnLjrnDdRY7tdpbU25X0XTmVrj/ANKzS4VBGLRxRs/hYArQYOwLpxw4WtmN2qe9GalxdrKsRuBaXMb1iLBxubAH4iByUmMxt3yusewaH1COzUbH+80HlqAbjsIOhVOrwON2xyjkGgADyC58uGm3o1jIlo5/iE1r2a/yBH/zHf0WaxESaPaw9X43XbYfxPJcPILqb+EIzvLL5EfndJvBdJe7mvfz6zzb0FgoXjWX88oo8O4u99PHncC7LYkCw0On0srUUhNTmsDdrRfnu7/ZG4cOiYLNY0AbCybNhrS8PacptlI5EX/3XRlinGjKalMoY60Wvfz/ACWNr2C+49R+i3OK4c94AaGnz/6WcquGZ3EnKzsBL9v9S5Hjv26Nlc67MtUZQ03P6Du5Ba/h/EG/Z4tz1ba+JQz+os7vedCwcyLuOu/IfitBh/DIjY1mcmwte2pXRhil2Z3cslFb3L37UVaZhLRzKnbh7QujTMtoHdMV6CSiraRo5J4hHYjQewKbGU8QFFBGF7kT0HsDRTFO+yojlSyo0TsnSXqSYjxJJJACSSSQAkkkkAJeL1JAHiSSSAEkkkgBJJJIARXiSSAEkkkgD0L0pJIAaV4kkgDyy9ASSQB6U2ySSAFZKySSAFZKySSAFZKySSAFZKySSAFZeFw7R6rxJAH/2Q=='}} 
                  style={tw`w-full h-24 rounded-md mb-2`}
                  resizeMode="cover"
                />
                <Text style={tw`text-lg font-semibold text-blue-900`}>Start Budgeting Today!</Text>
                <Text style={tw`text-gray-600 mt-1 text-center`}>Track your income and expenses to achieve financial goals.</Text>
              </View>

              {/* Second Slide */}
              <View style={tw`flex justify-center items-center bg-white rounded-lg shadow-md p-4`}>
                <Image 
                  source={{uri: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUTEhIWFhUXFRcVFhUXFRUWFhUWFRUWFhUXFxYYHSggGBolGxgWITEiJikrLi4uFx8zODMsNygtLisBCgoKDg0OGxAQGy0lHyUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALcBEwMBEQACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAAFBgIDBAcBAP/EAEIQAAECBAQEAwUFBwMCBwAAAAECEQADBCEFEjFBBiJRYRNxgTKRobHBI0JSsvAHFGKCktHhM2NyFaIWJFNzwsPx/8QAGgEAAwEBAQEAAAAAAAAAAAAAAgMEAQUABv/EADQRAAICAQQAAwYGAgICAwAAAAABAhEDBBIhMSJBURNhcYHB8AUykaGx4SPRFPFCUjM0cv/aAAwDAQACEQMRAD8A5FJEWojmMWCC4ivCcnWdHTMFVyCMy9haZ+BBV4UVADH5djFGFkGrj4bAFDWLlLzJPp1hsoqSpkcJuD3I6hw5iomoB36Rzc2Pazv6bOskbQRrSN4XEfIwqQDDLF0VKlR6zKI+FG2e2lM2leNUjzhZFFHHtx5Yy00sZuC2FRoo3eD7M9/dbR7ce2GddDBKYt4zxNG0buM9mQmUTxqkA8ZFFEBHt5ixmlKGgWxiRMRhp7Hjx80ePEkojDaLGaMNJ0Ss81KAdT8g5j0lUbNg7kkMc+lBSQNWtE6lyVOPBy7GMOUZqio3eOpjyJROBqNPKU22CKqRlh8XZFkhtMcaAVzYxhRFzFhEeU6+mAy0xOzoJlBECMNUlMMSEzYw4MNIqxHK1b4OhYQvlEeyrk9pn4QshcJLEwTjauUw7F2R6p+EXJcpzFJzVb4OkcE0YCH3jm6mVs+h0ONRgGcfGWUpXSEYuZUU5uIWAqKueHygIhksJIUDCmPXJPw4ywtpNMknaMsJRPRLj1m7T7JGWbtPCiNs9tK1IjbBcStSI2wWipSYIBoqUI0BorMEAyMeMPhHjxtosPXMuBbqbCAlNRGQxuRKqoFS/aHqNI8ppmyg49lBLRoAPrawCGRjYmeSj7hipzVKP5vymNzRqDM0092RD6pVogOqJeJyHJMWQZz8kRNxiUxi7E+DjaqNOwVDCYrmxjCiLuKiJMp1tN0CJiYQy6LIJpibhoHaE8iXBZJgkBIYcH2irEcvVDvhczlg8i5A08vCFUTIS0VqQPxS4hmPsn1HMTBQU/NDZy4JcGO5WdI4bQyI5eZ2z6HTqolnEyvsFDq0ew/mN1H5GJctRSYrZDBBvD6qESRZBhqSXhLKEg/TJASG6Ql9jkjLXyg4I3jUz1GMojbNoiURtntpBSI2wWilaYJMBozqTBJimilYgkLaKFwQtlZjQSSI8eQ1YVNBlpA2184mmuSzG1tM+NzxlCd3fyjca5sHK1VCzWT2EUxVkc5UKmJVjqYGLMcKRydRmt0g7wcGno9fymEaj8rLtCqmjoKlWjnHYF2rAiiJLIT+IEiLcJydZVAyvoUyiElSiopSoMA19Qbw1Sb6JduNJ7rvy9PmDqscyvM/ONXRkl438RaxUxLkOnpujBR0qp0xMtJAKiwJ00J+kJS3OirLkWKDm+kaKeRLAZU1lAqBGRRYhRBvvBJLzYmeSbdxhxx5r0MMmARTMYMIirEcvVDbQLtDpolwSoJS5sJaLFIoq1wcUKyvg8w+YHEemjMEh/wNXJHOydnbwvg+4gvLbvHsXZubmIoVSWh8nwIxx5JUNTCd5asQy4fPeAYai0HaeaoCxhTGpE1OdYw08yRlmkTLjbPFS0RtmUULRBJgNGaYmDTFSRmmCDQpozrEGhTRWRGi2fCPHi+WqMYSZJQjDRX4jqygNFWGN8nO1eRrhCb++utnh+/miH2L22P/AAep5ss9j+UxNqOmdLQu2h7Uq0QHWsWq6c0URRJOQFq8NE4JOZnCzo/s6RQsmxEkNOtTk2N1w2DMZlhVRJSdCiUD5EsYanUG17yCEVPNCL6bS/cFY/JCJ0xKdAbeoBj2KTcE2N1uOOPUzjHqxPxQ3hOQr03R5wyP/NyvM/lVAY/zoLXf/Wl9+ZUuWnMvMpjnWW81qI+EJlKmy7FgUscW35L+DJKg0KkH8JirGcvUjJSraHtEMJUbZc2FtFMZldTNgooDJMjQzLx6ZmB8nRMBVyCObl7O/g/KWY2rkHnA4+w8vQsViXENl0DiXiB0lBBiOR1saGjCBpGpgzQ1UwtAsEu8OBPFiZMYZZBcuPGlC0wVnjLMEEjGZZgg0LkjLMEMQiSMy4NCpFKoIUzZKowzk3gHINQK8jFoKwao2IkEpsIW2MUeBE41SxA3vF2D8rORreJpCBLH2ojF+YKT/wAR0zgxf2kvyV+Ux7Urws38PfiQ+LXaOfR2GxNxmsCQYtxQs5uoyqCsrw6qHhyiogApnakDeNzR4peqN/C8i9q5SdeFgvFKpKZ0lQLsmXmIuwBcgdyIaouUWiLHkjiyRk+7V+5X9SnEZAqZqyhiSpTbKASkag6h/W8KjL2ceToZcS1eZuHNt16ql5r0v5iFi8og302I0PkYybsDDBx7PeFpT1Uo7BRc/wApsO8BD8yoPVRTwScuv76A2JF50wn/ANRX5jCmuSvHLdBP3L+C+XDEIkHcLinGczUh2UqKDnl6ZkZQSkVz1xqMk7I0a7wDG40dI4fmfZiOdlXJ39O/CXY0rkHnGY+xmToAzbiDl0exdmdEu8RyOrjfAx4aiwjyPSGXDk2gWLZsIgTC1IjDxXNTHjxkmiNRpjnQaNMM5cMQqRkmTIYkIkZ1Kg0JkVKghTNKKwgMRA7QlMnJSVuY8+DyW4KpVYQoeIvHMp1k9h8ou0z4o4/4jHmznolfaQyvEIcv8Y/8IBpiPJX5TAaj8rHaD8yHeYuxiFI67ZznFXmz0y3Z1C8dKCqFnB1Mt2SiidOCUJlEP4SpgJ2U5I09Y9X7g43Tt9K/9AtSyS51hq4J3Jt2zfgdamXOzTFMMqr9yO0IzwbhSOp+FZ449RuyOlT/AFZgRReEiatYBBkiam72zE6bFmhNqe73DpxyaaeF3xJp/FWL+K4+FKUZMvIc4WhdsyRkCSkDRjc+sKg9sa8/Uq1cY6jO5/8Ag1W3yAipbklSwFG5fVze8Z8TylSqK4LpaYNC2w5hkU4zm6gMoMUI5zRYFRphGYYxmo9pDeAY+B0Th1f2YiDN+Y7emfgRdjS+UecDjXI3I+AMtUbMLEfSdYlkdPGMeHaR7yPMYKE2hbBZrJjDC1BtGHjxZjx4yTzGmowzhBo0wzZcMQuRjnS4YieRlXBoRIglcELszVdSAIOMRU50FcBmBUsHqT/aFZVTH4JXGwwmU+nzEJsoSF/iKkQp3I0+kUYZNEepxxknYjpwVPiMyj5ZPLc9SPfFm/zOWsP/AI2/2G/A8NyrSyVMxuw3Se8S5clpnR0+Ha1QxLplMbGJ1JFjixMnYHM/eZawLZg7qT8ni2OVbKZyM2ll7TchdxuWZc6YgkP4ilFu5sP11h0HaslzLYtnn2/oYpMsqLe/sIalbJZyUVZLEKUi6QSPe0eyRo9p8m7h9gDEqmYRlM0gZcjZiXT0YbRFJVdeZ245HkUd3O3r3AVbJ0uep28hCmUK32ZCIAoTN0sw1EzQZw4xRjOdqEF0mHkDJvGmUeLMYzyPqZV4Fjoj9w7M+zER5lydjSvwF+MzOUecBBDcjF+snsIDKynTq2WYfPdomOjVDVQLtBAXyH6BdoWzGa1LgTxcldo8YVTF3jxpWtPeNPGabLHUQSPWZFoHWDQuRgqRDYiJGGYIYieRjnCGITIG1hYGGxJcr4DvDavsU+Z/MYRm/OyrSv8AxoNOGsofH+0IKgBjNybjfdvun6t74oxkmcBSkp8UFx7X4gfvpL38n9Ic26I0o7/v1Q2YKbpvtfmH4U/590S5Do4fIYQl0m+g69vOJ/Mq8hbracImZybJKSbre/wimDuJJqIKM6b/AJObYtMzT5p6zFe7MWi+HCRw8vM236luGrFwzWcl9e3xh0H5EeWF8tk8RqWQXDjTK7Rs2kjMScpUnQk4gq8c+Z9BgXANmGEsriikmBGmpEGhDDWHGKcZzs4XSqHkLRJ40Gj6YqPM9FEZCrwIzofeH1/ZiJMvZ1dM/AW4yrlHnAwHZGL1c7aH3QvKinTySZbhwI1BET7S/evUZ6CZaCoBsYMOmcvrASQVmtcyBo2y5My0eaBTKZk3mjKDKpk7uPjGpGERN8oKgWz5LHVP65f8++NFtlU6WD939Me/cQSFsq8IC/hp9w6nv0aNv3gV7jMuxshA9B9BBoW++hT4hmcy/OLMK4RzNXLsJcNzPsUev5jCs68bH6N3iQdMwNcfCJ6LLF3GZoc9vPsevb4GKcSIs8kheCk5i/caHpOHXXT+sQ/n7+RHavn77+/mN2DFGcXDcx0O5Uev8R+ES5E2jo4XFO/v75GOjqAcwItl6fp4XPHtSDx590mn0LuK1AuBnJLPyjbS5EMxpg55Ju+Wzm1eCJqwdcx+N4tT4OLNNN2XUamLdnPm4tDIdk+deEjiiuQ+Yjcn5TNMvGKFebxz5nfwrgHLMKZVEqMYMNktUGieSDFArSKIEGdBQKh5E0WZr/rpGgVwRmKjGbFEJRvGIKXQ8YBN+zEIyrkv0svAGKioSEJ5XuPXWEqLsrc0kjDMqQSMwTdXLY2KSkt6uzwTVIS5SlKo/d3/AAXLplrujL7WZxuJnN8MyB6wqRTgk1W70/ijbS0MwC7e8d/7GA4LLDdBIWE3bXqIXKhiZpXKV298YjWz4zGjaPJmVdQM0DQVkZlUn9PGqLBciHig6QVAOR8mYr9Hs/8A8T7o2gGyRUevlf8A5Dr2T7o8A2aAEsbj3nv9G90ZybwA6ts2qW8z/aHx6Jp9iRi9aFFQH4jppF2ONI4uoybm0hg4UmPKT2J/MYnz/mL9F/8AGkMNRPYa+8P/AHidItlIWMYmuSLsbFhsWSduhUfSKca4INQ74+/T/YAk1Bzgvf2tDqWUf+6Ysfyw1onjLzscMJmaXDXHuHR/9tH9UJ6f39+ZVTa74+/9IYpJCQXtmSWOr7QEv4CgvL1FrEqg5iMy/IJZ/Up+sFBJ9I9km123+hzycs51lTvmOt3J084qfHBzE963I9opnMfL6iCg+RWaPhPsUmch8xG5H4T2mj4zHTYcnKTMF1Bm/CP77wuONVz5lGTUS3LY+v3FqspFImeHuSAk7FywMRzi4yo6+LLGcN/6jTJ/Z7NmpC5KsyDYKLAkp5V26ZgpuzRrxpeZI/xCa4cGK9NTzFLEsIUVksEZTmJ8tYFFk5RUd18BGjJFt9G7w6BHl9QmFXHp0hxHRITNP1tG2C4kVTLfrtGWEo8nqVXjTGuBmwSpZJEenGzdPk22gjXVacgf8Wx84VtplbncUZampSyGWq6i1z/APn84GSCxS8cvl9Q9g89LAObgb9PDPXoB8IDbwPeTmwzQ1YbmUO9+wf5TPeIRKPJZGXAco5gb20H9F/rCZIfFka5YA1T6Ex6C5PSfAMnVMN28C1PkDYhXEKJEC+B0WmZ5NeVEG3wjY8gzpG1FXbQ/rT4lMM2k7mXoqh0LfRld+h+cZtB3FwqQ90k679yTv2XGbT240onBmy37ku9/7GMo3dwLWLZyt0oRtdnZ7fh694pxrgg1E6fkJOJU60qmkkKCZhQTa6tSQPw6X7iKUzlpqT+If4XqmQkdzu25hWWN8lumnXA01tQprhOg0YltjqdjCIw5LZZU43xQvYkXzHsfyr+p+MWeyqKOS9Tvm0/l+5ikq+0cMSFFvRcxT6/7SP6oW+h6fi+/f/oaMJFwACbMNdhLT8h8DCJdlkfy19+QdqFciOU6d7aPtGLtnl0uBXrZgc8qn8j9QIqwQrlkOszW3FJiViknMLap+PWHzjas5+Gex15A2jmc38v1ELg+SrLHw/M30k1HiJMwAoGYqcPYS1l27a+kbN8CUnTrv+0RngMjKrO6Q5GilAlKin+FxbtHt3Fs2MG5OKXn15gmZKUqdmUlKkSFhajblCUeIoG/PoLAWdLxHkcsk68kdfFGGDF3c5Kq7XdffzFg180ufEWCSSWWoByXLAG14ZvL3CL7SN8rFl5FJW61EKCJilKKkCZlEwX1BAIHTMTvCfaE0sEbTXC816119+YYRTzJqZc5KCrMGWUjWYlRBJA3Iykn+LvDo+TIZyjByg38PhX/AGaJWHzjoka6Z0PbWz7fUQaEucftM9kyAkq8S4SnNyqF84TkZVx94H0MeRknf5fM8/fZaWKJQcu4Wc4Ab7ulz11GzR6zfZt9s9MxEyWpYSUrSQVMeUgliQnVIdt2vHrPOLjKvJmukmkB7sXY9W1h0WSzjT4Nk2rOQMQbuxHnAyXmMxT8mRqq/lltLS+Ulw4++R1/hhMuCzFy3z6fwHcLqGIsoMPoH2/h+Eeo2cvCw7QrBYLRlO7khmSkEafxq90KaHLLz4eUHMNmct5YffmOpYn5mJ5xp9nQxzUlaRLEqhOW6Qn1VGQi7CySVC/VVg2MPrgQpcmQVDKfePKJrnaooqJpfM3rlB+LRm2jVktUeIxMCxB9B7t+re6NoBs1Sq5B0Qr+ptXb73RSY3awHNG2RVJJskvqxUp9yR7R2ze+M2MGWaMVuYVk1JYgKQk7vmPUbg/rzhbjT5HQy7o2mA6uUpSrkb3CO3KR5Ev6RRCW1HOz4PbTafVLy94lISP3oSs5UhCVpJJ+4JayQSNf/wA6Q6+CTJDiW31GLh/DAtAmqYGYcrJ5UpVd1BmbVJbTWPOfFGLC07TZuxKlmIYhKVDZT3a+r+kexTjZubDlhCuK4fx4/oyeBbqWJ+BO3kIpciOGNt0CxIWJ2W4GZtDofHu7+Z/mHSJW0/v4HSjGS4f32P2FSlZgGYB9j/f+KJp1RdDd0ez5Cy+u+w89wdzB2qAp2A62UoEk5mP/AB9fYAMNwMn1i6u/v4HPcemDQfjYfGHZnwRaSPiv3GPCUhU1KSWBYEhiQHD/AAeFw7KM/ELNuLDwZak8rlwVkXSkukBPcpcnssaaxmWdKvM9o8XtWpviP1+tfQgmoaRJy2HhkP8AePOrfYX0j0VcU2FklWSahxz83wvuhb4nW3hDstf9Sgj/AOuJ8zpnQ0C8Mvkvr9QFnhG5nQo0ylXHnBITJcBWlqFWGYsFuA5YFViR5gAekPiyPJBfsWpmW9YKxTjyEaiuQZUtKTzEDPY28PMlAc6uCD6CN3CVhak2+vL59g/xLf1fKMsdt5/QlRVCkqSU681tQXDEEbgi0eTMyQTTv3DSKlc9ASpsw/0wAwd7oA7hgHvyiKUuDlSSjK1198kJNQZDlfLziWrdkEPMZjd0kb6E9YByD9lvfHoDcQrkKUkSwoJEtrsVXJKna2qjtC5OyzDBxTv1+gy4bWpzJzKVcJJGVvaZzp/uTD6CCRmVeFx64DFBiQUc2bcFuj+Goj3k+6BUSjekkvvyGSkrU7pe7G5HQfQe+FZIDNNl8MfgYserUFmBTrb08oHFFrsbmyJpUK86tF2MGwYsrRWvvHkbJ0fVWIqSGBt5fUR6QMKYN/6konr7+hbU9WjEwmkjfKrG1zejaX79E/8AbBoQ2EpFYMpJCjfKPZcE+03S+cesakL3bppPrv6f7DmF13J/puwLuv1ds2gdUBkxP8w3FnjGbhXv7/v5mLFJ4Wu6AWA9oktYHdxq8FGNIxy3q695zasxAeMtRAAJ0Gg8oOTpiIQco2vMdMAxNPgpSS7B7bOe8bV8oByS4Z9iE9SpiSMpSzNmc6v93SGY+xGpxtxs0SqwMxbzckAgp9SP8wya4ZHhc9yrnn6oFopVKPiJYpUAQ5AX7MgMR1DXbrE50Yz52vv+vv5jZgE6anLMWTkzEddpr9+3oIRJJ8Iti3FW/vsMrn2UXLX2NrmN4MViziSy91G27OfrD8FEmstLlnOMbmaf8/7xuZ/yDo49/A24LhJQPEWeYpW0v8LyyUlZ7i7a9YDFBy5QWqzwg9rVvj+fvgC41UKUCVlzYX2YM0BPhFWBuUrNtHMeRlP3EJWnRw5AUH6HMD6QyL8JLljWW/VtC9xZNHjhABAly5abl3JHiKOlrzDbtEed+No6v4fH/Du9W39PoBSYUXm3xA9m9oMwaz+UMtE21mmRNb+ofWDTFThf6FqprDXvBWLUbZ5LnXjyZrhweqms3rv1Aj10YoWydHVsoMBvrfURsZ0wcuK48h5E6wipSOY4ckZ9aZksBVgncJJJzAM/VgkCFuVjY4dlyX32EOFwgzVh3+wV90g6iPcXwDlvZz6+tjFjygJsr/25extdOvpGab8r+Jd+Lr/NH/8AK/krwxYtbYbkfdl9fI/0mGpEqa4+/T+xwwsJUx8NRsPvbhgduxibNa8yjSpXVdf0L/FdRlIABAvsTcDraNxrizM8uUhKnV9jeMYyLJ4dUFZyghy+pAAAuSSdAA942PIGaajywhVhWywyCUzFKDBCkkWcOS7sNyxgmTwzeq76KEVMmaUISmalRWUleYKBBDJJSVBtCS3Qi7xh68kbdp+4NzaQSQludHiqQpwCVMbi5LBs47kvGKXiaRT/AMZywxyzfbaS9OP6IoltlSTylRUDnsrlkXBCrupS/wCqHwjbII5Xdpc0v1DmH1BTuwbck9P16w6cU1QpSn3Hv3sw11UoqJKpaXJLvo/Zh84VtS4R0Yzls8VR+/kcrxEK8YpDklVrM/fyiad7qGYdqxKT6Q3YaQiWEm5AuevX0i7GlGNHC1F5Mm5fI1U+DqWc5zJSFy2OVwQtTa2ZoVN7OUVYE8zUX5ug/K/dpRyzFJOVUzM5u2UKDjayYRLJOULR1MGmw4NY4ZGqV/v/AASwnDZctBVM5vsswBVa4KVWtqAYKDcuPeL1kIYq801ff7eRvqcVYKRKdCCpwokkuTduzq07mPQw7a3dmZJxyycovj+PL6l0nESvlMwgXIPN1zMW1t8oOeNJWkLi9tPc6+f35gqsSASc+Z7AZS+7sSddLtBYeuiPWJTnSl16evp2KVfQyUOqYp7LMoAjNnShanKdbZFjo4hWWpd9fyP0854l4V4uL9Fyl83yvh8TdTrCjOuzKYAm/wB9B84qg01wcvMpKm/vpi9jSJZLNcG9rG0JzKJ0dI8iXuJ4VUiUULYFkkMRYnLyuNwFZS3aMjVI9mi5tp+ovcTSkzKqaUGxIYbsEJAHwiTLG5s62im8eCKf3ywZNoF5iwOp27wt43ZTHPClY1q4GY/6pADFy0Vf8aPqRvV5ebijHU8KzkpUpCgu4YadX+cY9NJJ0AvxDHa3Kvf36AKqC0FlJIIAcRPK06Zdj2SVpmczz0gNw3Yi4KUokJDskE+4QVtvgXUYrlkaOo5h6/KMhO2blx+EYTUWH63izccr2fLDVfiktM00ykpQhapJMwWygpuLDfL8YRnk45OPQt/CFDNpdmRcOXL80Vf9TSnJ+6rdbzELU+qM3I+ewe2kMWXhepJPSP2uSMV4V0xpxeaZoMyWSpKJUsFQyliQXs17ZY3DPb4X5tlf4jjlkbyY6ajFXyDKHEg98z3Nh3WdMv8AEf0Iqi+TjyyOufp7/wDY5YFjQIymStTPqrIGJL6p25j6HpCc2O+bH49S4yva39/AGcYlS3yylpSgm+dLEEWLeUbihS7sVqMzk1xXzs5PX1CkKWk7OfR4mySabTOlggpRjJG6lrimml6jxFzHazhJQEv1D5rdzBQn4UKy4rzS9yX1MczEkpcKu4B9zgHUXuYx5EuxkdPJq0FsEmIKJi7iYFSzKzKUBZXN2Ibq8bGcWBm02W0q45vr6jUJi50iWAQuaZq1KSld7sAWGzqT74FOsjb930OhHE3o8eOPab44b6ZjpSpkZklgHSFKVYKAVax/Ej3RVGSfRyHglDmX35DTTzUjYfE/SKSODivL7/QHVdSgHYdmH+IUdGeSMfQ5fxLPm+OtZzJvym6XHaOfmclNlmlUJY1fN9jrwVK8RKc4zDwHcub5RcnrFUJ/44/BHIz4ryypcW/gDqrFJwmZZa13KXKbA5RZgnS+5vAyty5KMeyGPw9+vn8j1NQouqZzbkKOZR9kmx6gNfrDE6XRPLxTu+fX9Q5hlZmlpORjla4TZksWD9Qs7w+DbVkeaoyruggZ6ypsw31F757dNcv9Mel6FOmut1+v1C9PMWOYKFn6MxJ7dLQudNUy2MJSXdA7FK1WZRBIdhmOpGlhoI3HFeZJqp5MeNRT77fr/o55PrEyp6FzAVJE4hQ6hSJiSGcdYkzOmvj/ALKtPj343Ff+v1RqwuqUpCFqLlXMo6OS5Jt3h2GT2KybVY17SUUUV9QCpQcKuHDsfZEZOXIzDjain1/2e0iwUJ1FjY+Q390ei04ozKmpsH11PzKU2oPf7ohU482VYcnhUfvsjSp5Rfr84yPQWR+JnRZq0pNy5Ow1itMlySpPzZdmGU8ozG+UXboVPZMMsk/kXMYw2RMZSl83NnIDBybBANyNbtvCJwUnyU4crguP6A0zBKbbxD5qA+kK9hAd/wA3Iuv4NkrC5CAyQe5zG7BocsUF0Rz1Wabt/wAA+swOWF50uAdWUCxI6EQmeCN2ivFrsjjtf8GmTg6Vu008odQyORfsqC9mn5gf8lruISxfD5H71mzrJHhbJyhknm/XWAmo7tz9Bmic1h9nDrdy38wWuglBKpiUqUEqdKCWCXZ1Kym948sMUt3YyernOXs26X8jPwhXpMmqBYMJWVttt3uwEBaeWKLMUZx0eWfwCUrJmZSARfnCemoI8h8Yrp+RzHki+JK/eaUTacyVEtdCVBiUkgrIDNc2aFzk6s9hyQlkUdtW6/cB8UY8oT1CW6UpDOFO5yg83fb0gcOe4ha78JjgzSiuVwDMYkypU1U2bLlKClMkEuDnUDMGUtzBHoCtMeyOL7RNpvauKhFvjv5dc/H9ieK4BLCAQo5ZQly+VRYPf740u57vrC24xahTL9Ljy5cEtQpL81O/9gulwySkhczMULRMCFlJLrBDZQglQa9yPdGLGm7l0enqZxW3C1uTVv3e6+CvEKfxZiFeGycksKNi5SXexfTqmCcLfQnHk9nFpzt23+v36hPhilyLCnXyhnbKScssa/yKP8whuPDu7++gM+u9k7i6bvp/H/f7DbiFCAiUZdkpkjMUsQLNzNvb4QEY7ZNPzfBdkyPJhhKD6hbr6m+kCCQ5DFTZjLDA8xbN6xVK0uP5OQskb5p/Ix1lTTpAKJqCSkkg5hoWsEnWEQk22jqZp48cIyVcr76Yn4/U0i5ylTEqCQqUEnw1HlN1auOsT5+m3dhfh+WTzwTUdrb3evu9X+wQTWhVPIEgqZIWAonK6D7OjHRoowxuCfuOdrpr/kT54t18LAEynmKmFkrsblCZaks27HNGOL3BwlH2d8fO/wDouRhE4p5UBQIJ1A6a3tvGuNLk2Et74sL4VTLRKTnypsX5idAXsPX3wzHJ7VwTajD/AJHckv3/AIsIpURMIBJtuoAWMzYKfUfA9Y2VuQ7Aoxx8cvnvhefl/YaE1RSQZiQOjG1z0Hl7oHj0KlKTXLBFRTB1EzE+7ueoENiyHU40+5HPeKpWVbDQzEkPqbFzEGqVNfE6H4fK4v3JmnDFfYo8h8obi/IhGoX+WQFxCaRUK3Dj8oibJKsh0cEE8C+/M30M5kJIXsfkDp5gQ2EvCqZLmhc3aN9JVAE8yTrbQsEEnf8ADKA85kMUvf8Af2v3FvFa6+7/ANt/oMdPMVlYSgpiQTy3IJCvi8PT4J5pp9GGbXrmLCJaClza9zs5ygXhe5+h6lV2POF8Flct5sxQJ+6hgAe9rxk89cI9i0bkrbErH8BVSz1IWrMDzJO5B694yNS5NyXDwAiakRro9Fs2USTlSAHcsB1vDIdCMv5mQxnDzKWUqBBIBEBNIdilKqY08J4SZUmqnTQwVJUAO1zGNVJHm90L8q494q1lErLmRbMxboEhg3q590ZLHbtDMedQiovz5BsvEDJUBMcJI2Dq1+UB7XY6Yx6dZk3Hlhelq5UtMwJCcsxcskvoAq9mvbygZwW9STH4NRkjpcmGSdtcc9BfD+PEylGUqUooCpjKFrEWs3f4QTmnKiLHgyLFbafC/cXCtWZK5UzMAzhTEpAU512j006bgxum2RyRWVVyuTdi03OubPQkKQV5MzcqiEBx7xCcTW1RfZ1vxHHL2ss0HcbSvtdIC1FMVqSVU6iCkzCrMtsoIBPlpd4zJw1fmK01TjP2atx7SDOP44UzVS5ZSuWfDLWUkkau3pDZUp2Q6dzlpnjfCu6Sr+xbqsbmkykk8oUrlAAAzG7N5mFSytSQ+GkhUn512M1BXJXKTkZ21i+E1KPByc2OWOTUkEOG8VK1qQpIdJAG72eGYsm64sn1GBYnGa5sK8T4x4EpcvwlKEyXlGUXBzf5iXVutr952fwpxayRXnCl8eezGnFVEKlpQpMvOFAK1cAPzGGRywu2zmy0eaqr3g6govFI5khKbHmSXuS1vOPY6k/MZqE4RSbSfxX0Df8A4fl1SkoXMZNnyg6CwubCDzRuPRPo5KM63q/g/rQx4vwnTU9IoIQ3hIOUuXOUbneJsWSTpI6OfBBXOXPIm4fiEqakMlKVJ5SWcg93/V4fHxc2SZH7PhRS9OL/AJAOOYlNlzFEEqAS5u4djpC5y2NuKH4Ie2glkfNhjAMcRNlpUolKi/lYtcQ/FlU4pkupwyxZXfu5GFGGJmqdLOQzpJT6sCx1J8zA5HTKdPDfBUapdJksrKAdykKbXY6/4gN19D1Da+a/Qz1HhpdpiX7Iyt6MIODfoJyuCrn9jmXHU3NOGQlRDaDz0ESazlqiv8O6k30yyiQsy0cv3Rs20Mx3sRPlcfaS58wBikhfjKIB20/4iIssZb20dTTTh7JJs1ykqLAhXs9/ww9WIk4q2q7+pmqQpJB5hr919Ut9TCp2mOx1JVx+psk48UhiEE3uUqe5fYwa1Fd/UU9Gn19B4w9SUT0zFi3yfQxfNXycPFKvCzqNDxFIEv2x6GJZYZNnSx6rGo8nMuPMYE+fmToE5R6GGRWxUIlL2stwpVNaEh1WjJTS7G48Lk/CbMExsApU2js/mYLHmTQnUaSUXx2aMYxrx5uYs4Zo1yV0j0cc2rl5jNhtdOMiYmY2RdMspNiwFifcRHpO+RUbtQT4uvgLVJOJTmvqyR5AN7hG4/yhamnks3r4Srpyc6aWYpLe0U/3vATlG6bQ3DDJVpMxUvCtQtZlhLGzhQIytq/SBljrm+BmPUbk4JOzRM4fVIU05i+4uL6w3HFMmzznF10QVwjnClImMHsEkuz/ANoyWKPwDx6mdWkmWYRh/hhEmaXk+KVKBFySktcX1aAWBRlY/Jr55NO8a45Ka/xrJQEJR4a5QzW5FK6Eu7AQvLFTpenoP0GXJpt8ut/d8AZGFJTrM3OgJ37sI8oPyR55YPuX6J/0ZanDUOkjOb9k7+sLlik2hsNTjjF9v9v9nmHlcogpQlhYuSdz3+kZjhOPmbmzYZ2tqv32xw4NqiozDZKiQzJSDpdmHlF2njF22cb8QyZI7VF0vckb+LZyvAOdRNxlvd3Gno8FnjGuhWhyZd/MmLhkBd93f5QO2xntHHhmPh1c5Cygl0MSAw1zDdn6wGnc4un0P18cM4KaXi4/ga04uZScwsQw95iuc/CcnDiftOAoOIJtRLyrLunTaFxhFcooyZpyuMhOxnh9QVnRmTe7OxDbtCJ47laLsOfbCpq0DEoWgELDhjA8x7GNwm048Bzh2iRUSxkSbO+zFzvDsWxxI9T7aORoZMG4bnzJh8KcUkWKTf0PSMyzUBmlxSyJ1SZ02i4QleGBPUqZMYZlBRSHb7oG3nHPlqpX4ejsx0cdvjds53xfw1NkzFplLzAsUki4BB36xdizb4X0zk6jTvHk9UIWIUc9GVK5TlSwkEb7C/8AeBluQeNQbdOh6oP2dzFS055qUkJDgJJb1e8Z7aKVHv8AizbbsU+NOGv3RQVndKtCzEEBmMC6lyNhuhUXyApElyAkPbb/AIxqXoZOdLn75LU0yhqg/po3a/QB5V5MsGEKNwhTekb7J+hn/JS8x24imylKKhkbkQwIclSeg1F+sBhm9hV+I4YPVbEn0uvv6mSmTTEf6yUFjYki40DHc+cPeWl0c/HovaSa3V8eOfT7YGq6IkrUolCUZSsqF8qywIAd4XvjO2hmTDl0zjDJHlq0YcWwRM+WDImCYvMrKgBlBKRqzu2nvEIzeJ1+50tJj244yXMndx+HmYaClKZaQUkEO7jdy8MxxqJJnyXNs8ocGXUVORJygB1HoB26vaAcLmOWXZi5XJ0TGcHmU9NKMpWYeCZczMLhBZyIauXXoQ7VFOT7fPw/7Nv7NuHkzFJnTE8iVcoaxI0J9YzLk2Qpdh4MPtMm6XSOwSDaObLs7kOhE484gkUU9ClAlSkELCWdnDE94rwxcsfJBqJxhm4Vtrk5pjXGUqoU0pBbqpx8AYdCXkmT5sbbuUf3f0oaP2eKRPWoKCWSBYDX3xuaVR7F6aN5KpL5D+vDZPtCWkHskRKpvzOg8cV0c/4+wySlHiJSlKnawZ4rxyb7OdqMcY00c/TJJ0hlCHNLs3UeDKXufTzjdhntb6QWl8IMnVR/XlA+AbtyvkpkYR4b2Iu490UY4Rrg5+pyTTqSMWOzWy5ua5Fye0Dm4D0icrpnlGtBJD/p49FxMyxmkbqSkSFPbQ9Oog4JWJzynt5GKjwuUpAMxLpNy8Dmk6pD9Hji5JyIYnhkmWkGVYjQA6+kBim32N1eKC5i+TJLxoIBE2WoDTMziBmvFY7DNqFNAOtxKSokghvKD3RoncMm7hFvD2OSJaShmuVApDvs1vKFqUXwh7xzXMhp4Cq89bNmm3KkIB1IYhR87CE6hPbRRonDffmMvG3Gi6UBMnKVkOSQ+XpZ9YnxadS5kW6jWOHEAJhvD1dVS/3mbVhK5gCgnK4Y+y5BtZrAQ55ow8NEq0s8q9pu5Yk4xj8yStUuYB4ktRG1lJMPeSKXBNDDklLnyC8j9pk7wx9gkrIuc5b0DW98JWNPkreZptCDxlxBU1kznCUJR7KUvvqSTqYVk3dLoqwbK3Plg7AqpQWHOj/IxuGTsDWYo7OEHcTrlgAI9d4pnNro5+HFGT8RjTj1aAwUG25YV7XIVLT6dev6nldhM/wxMSgsC7jUBjfrHsmOW09p9TBT7MKkEi5MDXA3crKqfEJ/i5TNWUmxSVEpIALOk2MIjFqZZlybse58ul3z/Jun1OVKiBlLG6FFJ+sNyLwsnw5FvXH6GqlxpM1MlCgoEITKBBL+2ASSFByRC8bcYt+pVqVDUZMcXwo0ulyGZWIfumITAmWpaDlQXZRDhKnFnN+pjcWT/wBmZr9JCEpezj18/L0HbiHFkrp5SQW8RF8wILOH5dXinH3xycXKnVSdfHv9Oxz4YmS0yJYR7ISG917dXhGVPdyW4JRUEkRxvHjLcIUzakRuPCn2gc2patJitK4RFeDPqJigFvlCWKiAWclT+6Dy5lDwJCdNppZP8kn2cx454SVhk5LL8SVMBKFMxBDOlQ0e4vCYy8zoSi34WDMI4nnUixMkqvoUm6VDoRBPJxQuOn5vzGlf7WKxaRlRKR1spT+8x6O2uj04yurAGK8V1FQv7VbhrJAYD0g1krgS9OpK2a8MqgWcxTCVnOz4mn0P+BzZYaNnbXAOFpPkZUz5RH+IkcZI6cZwaB1ZIl3MUYnKiLUxg2JvEiZbAADU/SKZ/l5OdhaWTwCXOqMswsbPETlUjswx7sas04LiqysB3DH5iDw5XYnV6WOyxqreIx+7KSxzFIT2BNnhs3xZNii920D4VXzMycyiRbUmMhJ+ZuaEVyuw7jlQDLJJHaN9TLtKjl09SypTEs5bye0c6V26O/BRSV9hTB5hQkevzMUYntRFqoqcmF5PEhlrt2hjy8k0NI9to3Lx5E3mUXMEpoCWGa8hjw39pa5MkSvDSspDIUVEMBYAgC7ekInijJ3ZVhz5IR2tCBXFc+YuYsupaipR7qLmN22b7TaEsPwsqAF/SKIY+OTn5tT4uBgPDMoS3KbnUkvGOMbpGrJkpOXAI4b4ep11BC/ZSCpKXbMxDA9RvCZwUeUW4s8snDNPHMunpvDVLZBU4KOrNzAfrWB9pXYT0+5+ESziqDfSA9tEatJJHTE4hTpk5lTEs2gvtpFMpN8ogx44x8DfPouRAqJ8q5CVEbOQPgB9Ynk5M6EFBUqbBtNVDxbS06nqdj1MJivFyyucksfCRurKs5FNlFtkpH0hs4LaybFlkprr9EYKaqXlHOfQtuekKjjjXRTkzT3djnwySuTLKzmJqmJVckeEbX2gsUV7ZcBa7JJ/hU5W73Ln5oEqxJSVqBJZK1ADYDMbAbRUslM4rwKUU16IYsJ4nKUsCR5FobGSZNOE4PgurccKwzmCdIWtz7C/C37QZUiUJNSFDI+RaRmcEksoag31iHNjuVo7Gky7YKLEr9p/GKcQXLTKSpMqVmIKmBUpTOWGgYQqtqosi9zsRSYBjUaqb2R6/OGQ6E5PzBiio0EBRDkjf1iiEFVsgzZpJ7UZK6Z4Kxl0IdukBN7HwOwx9tDxHW+HMESmUnxVqKiASxYJe7Dr6wbytE600X2Z67FDInKlqLgb9QQ4MOjJSVks4uEmjHO4hzJLP+hDYNIlyqUuLFDHK2Ytg5Gpt6QjNOTLdHghCwMdfWJ/M6HkacEUAvTRJ/MIPDwxWsTcPn9GMVJLQsHPcWs7RT2jmW4zRHECiWcqeze6MbSQUYuUrAk5aiTmJbo8Ibb7LYRikqXILqpwFhCZMtxwfmWUkw5R6/MwUXwBlitxVUSyVP2EDJWxmOSUSPhKEZtZu9EkzFJ3jbaMcVIN8MSl1M9ElDBSnudAAHJPpBrLSsnyaZydI6HiGBqo0JmpmCYkEBXLlIfQs5cPb3RRi1Cn4Wc/U6KWL/JF2CMex90Nb0hj2w5FRc8zUWuDn2JYoskFKikguCCxHkREOXI2drTadRBlVVTJhzTFqWeqlEn4xI232Wxio9IpjAg1PlLmMlAcu/lYxa05cI50JRx+KRGokrQwWG6dDHpJx7CxzhPmJkpv9QeZ+RhcfzD8n/xm2qPIryhs+mTY140ZJCuUfreFRfA+a8Q28N4rJlyZaVzAkipzEH8PhEP743G0sybGaxb/AMLljjzK+v0FurqwVrINitRB6gqLQUpKybHiagk/RF9FPt6wcJCs0OTcKswzeTeyRTPmPAt2MhGgbUoeFSRXjlRnFO+0BtGvJRZLSwglwDJ2yaa5aLDToY97RxBeCE+WZ5kwzFOqBb3O2NjFY1UToWCcbqTKCJkvOpIYKCmcDRw2sOirI8jcejNU1ZnLVMWbq22AFgBFMUqObkk2yCZiQDBJpCnGTYLxOcLev0hORlungwdlhJXZZhyWUf8Aj9RBY1yDndxXxL62qUhJKSxt84KcmlwKw4lOVNGAV5JBJfrCvaFTwKqR5PrAxY6xjmbDC7QNUp4VZWlRuozYfreGR6Jsq5CUpAJhyRJJtIvmSw0E0hUZOwRWCESL8RHCMWmU05M6W2ZL2OhBDEHzEKbKaGbGOP5lSgS8glpcFXMVEtoNAweCxtRdis2NzVC5XYiVbwc8lisOnUQUtTxNJ2WpURgDT6PHhkw2eAog76ejx0ccqdHJ1GNtWvI9x6oBCU7u/ppHs0lSRmixtNyAlMrnHr8jE0X4jo5F4DZUq5VeUMl0T414kYparQpdFMlyVzVbQMuxkeiDxlm0a6WaQPWGwlwT5IJs1eMXEHYnYiZmxtg7Dx3jxtUdb/ZlQyUUonZAZi1KBWQ5ACmCQdhaFZG7odhSq2Cf2sUEkJlz0pCVlZQpg2cZSQS24bXvG422qZmRJO0ctnC8ekHDoqdoEOrNVPUNBxkJnjsIIry0O9oSvTqyyTVEv5xqkBPEkV1K3b1jJMPGqs+AjDxCQtleh+kej2FNXErxFfIfMfOMyPgLAvGCSqJrLqPHj1mnojyMNVOuGRYmaC1OuHxZDNF01doJsXGPIIrFQiZdiQPVCWVo8BgbNLaacEqcpCm2Oj/WN3GNE66qExiEBJ7MH9BGN2eSoywJp9GHj//Z'}} 
                  style={tw`w-full h-24 rounded-md mb-2`}
                  resizeMode="cover"
                />
                <Text style={tw`text-lg font-semibold text-blue-900`}>Invest for the Future</Text>
                <Text style={tw`text-gray-600 mt-1 text-center`}>Make your money work for you through investments.</Text>
              </View>

              {/* Third Slide */}
              <View style={tw`flex justify-center items-center bg-white rounded-lg shadow-md p-4`}>
                <Image 
                  source={{uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBkJvLUxrEPL1Qwsm3USle3EbfIcX_kFGJgw&s'}} 
                  style={tw`w-full h-24 rounded-md mb-2`}
                  resizeMode="cover"
                />
                <Text style={tw`text-lg font-semibold text-blue-900`}>Emergency Fund</Text>
                <Text style={tw`text-gray-600 mt-1 text-center`}>Build a safety net to prepare for unexpected expenses.</Text>
              </View>
            </Swiper>
          </View>
          <View style={tw`space-y-4`}>
            {resources.map((resource, index) => (
              <TouchableOpacity
                key={index}
                style={tw`mb-1 bg-white rounded-lg p-4 shadow-md border-l-4 border-purple-500`}
              >
                <Text style={tw`text-xl font-semibold text-blue-900`}>{resource.title}</Text>
                <Text style={tw`text-gray-600 mt-2`}>{resource.description}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Interactive Quiz Button */}
          <View style={tw`mt-8 flex items-center`}>
            <TouchableOpacity
              style={tw`bg-purple-700 rounded-full py-3 px-6 shadow-md`}
              onPress={() => router.push('./quiz')} // Update to your quiz route
            >
              <Text style={tw`text-white text-lg font-semibold`}>Test</Text>
            </TouchableOpacity>
          </View>

          {/* Testimonials Section */}
          <View style={tw`mt-8`}>
            <Text style={tw`text-2xl font-bold text-purple-800 mb-2`}>What Our Users Say</Text>
            {testimonials.map((testimonial, index) => (
              <View key={index} style={tw`bg-gray-100 rounded-lg p-4 shadow-md mb-4`}>
                <Text style={tw`text-gray-800 italic`}>{`"${testimonial.message}"`}</Text>
                <Text style={tw`text-gray-600 mt-2 text-right`}>- {testimonial.name}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Enhanced Footer Section */}
        <View style={tw`bg-gray-200 py-4 px-6 flex items-center border-t border-gray-300`}>
          <Text style={tw`text-gray-600 text-sm`}>
            VisionX © 2024
          </Text>
          <Text style={tw`text-gray-500 text-sm mt-1`}>
            Helping women achieve financial freedom and confidence.
          </Text>
          <View style={tw`flex flex-row mt-2`}>
            <TouchableOpacity onPress={() => {/* Add social media link */}}>
              <Icon name="facebook" size={24} color="purple" style={tw`mx-2`} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {/* Add social media link */}}>
              <Icon name="twitter" size={24} color="purple" style={tw`mx-2`} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {/* Add social media link */}}>
              <Icon name="instagram" size={24} color="purple" style={tw`mx-2`} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={tw`mt-4 bg-purple-700 rounded-full py-2 px-4`} onPress={() => {/* Subscribe logic */}}>
            <Text style={tw`text-white text-sm font-semibold`}>Subscribe to Newsletter</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </>
  );
};

export default FinancialKnowledgeScreen;
